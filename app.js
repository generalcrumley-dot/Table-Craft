'use strict';

const form = document.querySelector('#settings');
const canvas = document.querySelector('#render');
const status = document.querySelector('#status');
const plan = document.querySelector('#plan');
const viewer = createViewer(canvas,document.querySelector('#reset-view'));
const native = window.AndroidFiles;
let current;
let planned;
let category='end';
const categoryStates={};

function read() {
  const values = new FormData(form);
  return design({
    style:values.get('style'), finish:values.get('finish'),
    legs:values.get('legs'), top:values.get('top'), apron:values.get('apron'), base:values.get('base'),
    width:Number(values.get('width')), depth:Number(values.get('depth')), height:Number(values.get('height')), drawers:values.get('drawers')||'none', keyboard:values.get('keyboard')==='yes', rearShelf:values.get('rearShelf')||'no'
  });
}
function sizeText(model) { return [model.w,model.d,model.h].map(inchFraction).join(' × ')+' in'; }
function refresh() {
  current = read();
  viewer.setModel(current);
  updateFavoriteHeart();
  document.querySelector('#preview-heading').textContent = current.name;
  document.querySelector('#description').textContent = current.description;
  document.querySelector('#size').textContent = sizeText(current);
  canvas.setAttribute('aria-label',`${current.name} in ${finishes[current.finish]}, ${sizeText(current)}`);
}
function invalidatePlan() {
  plan.hidden = true;
  planned = null;
}
function showPlan() {
  planned = current;
  document.querySelector('#plan-title').textContent = current.name;
  document.querySelector('#plan-size').textContent = `${sizeText(current)} · ${finishes[current.finish]} finish`;
  document.querySelector('#drawings').replaceChildren(...['Front','Side','Top'].map(view=>svgDrawing(drawing(current,view),view)));
  document.querySelector('#cuts').replaceChildren(...current.cuts.map(cut => {
    const row = document.createElement('tr');
    for (const value of [cut.name,cut.qty,cut.dimensions.map(inchFraction).join(' × ')+(cut.note?' · '+cut.note:'')]) row.insertCell().textContent=value;
    return row;
  }));
  for (const [selector,items] of [['#supplies',blueprintSupplies(current)],['#steps',current.steps]]) {
    document.querySelector(selector).replaceChildren(...items.map(text=>{
      const li=document.createElement('li');
      li.textContent=text;
      return li;
    }));
  }
  const oldIllustrations=document.querySelector('#assembly-illustrations');
  if(oldIllustrations) oldIllustrations.remove();
  const illustrated=document.createElement('section');
  illustrated.id='assembly-illustrations';
  const heading=document.createElement('h2');heading.textContent='Illustrated assembly';illustrated.append(heading);
  for(const stage of assemblyIllustrations(current)) {
    const figure=document.createElement('figure');figure.style.margin='20px 0';
    const title=document.createElement('h3');title.textContent=stage.title;
    const caption=document.createElement('figcaption');caption.textContent=stage.caption;
    const svg=svgDrawing(stage.items,stage.title);svg.style.width='100%';svg.style.height='auto';
    figure.append(title,svg,caption);illustrated.append(figure);
  }
  const note=document.createElement('p');note.textContent='Dashed lines indicate displaced parts. These are schematic placement guides; follow the written instructions for machining and hardware.';
  illustrated.append(note);
  document.querySelector('#steps').after(illustrated);
  plan.hidden = false;
  plan.focus({preventScroll:true});
  plan.scrollIntoView({behavior:'smooth',block:'start'});
  status.textContent='Blueprint ready.';
}
function download(name,mime,data) {
  if (native) {
    const reader = new FileReader();
    reader.onload = () => native.save(name,mime,reader.result.split(',')[1]);
    reader.onerror = () => { status.textContent='The file could not be prepared.'; };
    reader.readAsDataURL(data);
    return;
  }
  const url = URL.createObjectURL(data);
  saveLink(name,url);
  // Safari can start consuming the Blob after the download click returns.
  setTimeout(()=>URL.revokeObjectURL(url),60000);
}
function saveLink(name,url) {
  const link=document.createElement('a');
  link.href=url;
  link.download=name;
  document.body.append(link);
  link.click();
  link.remove();
}
const detailLabels = {legs:'Legs', top:'Tabletop', apron:'Apron', base:'Lower frame'};
for (const [name,options] of Object.entries(variations)) {
  const field = document.createElement('div');
  const heading = document.createElement('div');
  heading.className='control-label';
  const label = document.createElement('label');
  label.htmlFor=name;
  label.textContent=detailLabels[name];
  const button = document.createElement('button');
  button.type='button';
  button.className='shuffle';
  button.dataset.shuffle=name;
  button.textContent='⤨';
  button.title='Shuffle '+detailLabels[name].toLowerCase();
  button.setAttribute('aria-label',button.title);
  const select = document.createElement('select');
  select.id=name;
  select.name=name;
  for (const [value,text] of Object.entries(options)) select.add(new Option(text,value));
  heading.append(label,button);
  field.append(heading,select);
  document.querySelector('#details').append(field);
}

const hutchOptions = document.createElement('optgroup');
hutchOptions.label='Cubby shelf styles';
for(const key of cubbyStyles) {
  hutchOptions.append(new Option(styles[key].name,'cubby-'+key));
}
form.elements.rearShelf.append(hutchOptions);

function applyPreset() {
  const preset = styles[form.elements.style.value];
  for (const key of [...Object.keys(variations),'finish']) form.elements[key].value=preset[key];
  if(preset.rearShelf) form.elements.rearShelf.value=preset.rearShelf;
  for (const [key,value] of Object.entries(preset.dimensions || {})) form.elements[key].value=value;
}
function update() {
  invalidatePlan();
  if (form.matches(':valid')) refresh();
  else updateFavoriteHeart();
}
form.addEventListener('input', event => {
  if (event.target.name==='style') applyPreset();
  update();
});
const shuffleFields = {
  style:Object.keys(styles), finish:Object.keys(finishes),
  ...Object.fromEntries(Object.entries(variations).map(([key,options])=>[key,Object.keys(options)])),
  width:[16,18,20,22,24,26,28], depth:[14,16,18,20,22,24,26], height:[15,18,20,22,24,26,28,30]
};
function shuffleField(name, previous=form.elements[name].value) {
  const choices = shuffleFields[name].map(String).filter(value=>value!==String(previous));
  if (!choices.length) return;
  form.elements[name].value=choices[Math.floor(Math.random()*choices.length)];
}
form.addEventListener('click',event=>{
  const button = event.target.closest('[data-shuffle], #shuffle-all');
  if (!button) return;
  const name = button.dataset.shuffle;
  if (name) {
    shuffleField(name);
    if (name==='style') applyPreset();
    status.textContent=button.getAttribute('aria-label')+' applied.';
  } else {
    const previous = new FormData(form);
    for (const key of Object.keys(shuffleFields)) shuffleField(key,previous.get(key));
    status.textContent='All design elements shuffled.';
  }
  update();
});
form.addEventListener('submit',event => {
  event.preventDefault();
  refresh();
  showPlan();
});
document.querySelector('#save').addEventListener('click',()=>{
  if (!planned) return;
  const {style,w,d,h} = planned;
  download(`tablecraft-${style}-${w}x${d}x${h}.pdf`,'application/pdf',new Blob([blueprintPdf(planned)],{type:'application/pdf'}));
});
if (!native && location.protocol.startsWith('http')) {
  document.querySelector('#apk').hidden=false;
  document.querySelector('#source').hidden=false;
}
function switchCategory(next) {
  if(next===category) return;
  categoryStates[category]=Object.fromEntries(new FormData(form));
  category=next;
  const dining=next==='dining', desk=next==='desk', cubby=next==='cubby';
  const allowed=cubby?cubbyStyles:desk?deskStyles:dining?diningStyles:Object.keys(styles).filter(key=>!diningStyles.includes(key)&&!deskStyles.includes(key)&&!cubbyStyles.includes(key));
  for(const input of form.querySelectorAll('input[name=style]')) {
    input.disabled=!allowed.includes(input.value); input.closest('label').hidden=input.disabled;
  }
  const ranges=cubby?{width:[18,60,36],depth:[10,20,14],height:[18,72,36]}:desk?{width:[36,72,48],depth:[20,36,24],height:[28,32,30]}:dining?{width:[48,96,72],depth:[30,44,36],height:[28,32,30]}:{width:[14,30,20],depth:[14,30,20],height:[15,30,22]};
  for(const [key,[min,max,value]] of Object.entries(ranges)) { const input=form.elements[key]; input.min=min;input.max=max;input.value=value;shuffleFields[key]=Array.from({length:Math.floor((max-min)/2)+1},(_,i)=>min+i*2); }
  shuffleFields.style=allowed;
  const categoryOptions={...variations,legs:cubby?cubbyLegs:variations.legs,top:desk?deskTops:dining?diningTops:variations.top};
  for(const key of ['legs','top']) {
    form.elements[key].replaceChildren(...Object.entries(categoryOptions[key]).map(([value,label])=>new Option(label,value)));
  }
  for(const key of Object.keys(variations)) {
    const field=form.elements[key];
    field.disabled=cubby && key!=='legs';
    field.parentElement.hidden=field.disabled;
    if(field.disabled) delete shuffleFields[key];
    else shuffleFields[key]=Object.keys(categoryOptions[key]);
  }
  const accessory=document.getElementById('desk-accessories'); accessory.hidden=!desk; accessory.disabled=!desk;
  form.elements.drawers.value='none'; form.elements.keyboard.value='no'; form.elements.rearShelf.value='cubby';
  const base=form.elements.base;
  for(const option of base.options) option.disabled=(dining||desk) && option.value!=='open';
  if(!cubby) shuffleFields.base=(dining||desk)?['open']:Object.keys(variations.base);
  form.elements.style.value=cubby?'grove':allowed[0];applyPreset();
  if(categoryStates[next]) for(const [key,value] of Object.entries(categoryStates[next])) form.elements[key].value=value;
  for(const [id,active] of [['end-tab',!dining&&!desk&&!cubby],['dining-tab',dining],['desk-tab',desk],['cubby-tab',cubby]]) {const button=document.getElementById(id);button.className=active?'primary':'secondary';button.setAttribute('aria-pressed',String(active));}
  document.getElementById('category-heading').textContent=cubby?'Design your cubby shelves.':desk?'Design your custom desk.':dining?'Design your dining table.':'Design your end table.';
  update();
}
document.getElementById('end-tab').addEventListener('click',()=>switchCategory('end'));
document.getElementById('dining-tab').addEventListener('click',()=>switchCategory('dining'));
document.getElementById('desk-tab').addEventListener('click',()=>switchCategory('desk'));
document.getElementById('cubby-tab').addEventListener('click',()=>switchCategory('cubby'));
shuffleFields.style=Object.keys(styles).filter(key=>!diningStyles.includes(key)&&!deskStyles.includes(key)&&!cubbyStyles.includes(key));
const favoritePanel = document.querySelector('#favorites');
const favoriteList = document.querySelector('#favorite-list');
const favoriteStatus = document.querySelector('#favorite-status');
const favoriteButton = document.querySelector('#save-favorite');
let favoriteDatabase;
let savedFavoriteIds=new Set();

function favoriteId(settings=Object.fromEntries(new FormData(form))) {
  return JSON.stringify([category,settings]);
}

function updateFavoriteHeart() {
  const saved=form.matches(':valid') && savedFavoriteIds.has(favoriteId());
  favoriteButton.setAttribute('aria-pressed',String(saved));
  favoriteButton.querySelector('span').textContent=saved?'♥':'♡';
  favoriteButton.title=saved?'Remove from favorites':'Favorite this design';
}

function openFavoriteDatabase() {
  if (!favoriteDatabase) {
    favoriteDatabase = new Promise((resolve,reject)=>{
      const request = indexedDB.open('tablecraft',1);
      request.onupgradeneeded=()=>request.result.createObjectStore('favorites',{keyPath:'id'});
      request.onerror=()=>reject(request.error);
      request.onsuccess=()=>{
        const database=request.result;
        database.onversionchange=()=>{
          database.close();
          favoriteDatabase=undefined;
        };
        resolve(database);
      };
    }).catch(error=>{
      favoriteDatabase=undefined;
      throw error;
    });
  }
  return favoriteDatabase;
}

async function accessFavorites(mode,operation) {
  const database=await openFavoriteDatabase();
  return new Promise((resolve,reject)=>{
    const transaction=database.transaction('favorites',mode);
    const request=operation(transaction.objectStore('favorites'));
    transaction.oncomplete=()=>resolve(request.result);
    transaction.onabort=()=>reject(transaction.error);
  });
}

function recallFavorite(favorite) {
  switchCategory(favorite.category);
  for (const [name,value] of Object.entries(favorite.settings)) form.elements[name].value=value;
  update();
  favoritePanel.open=false;
  favoritePanel.querySelector('summary').focus();
  favoriteStatus.textContent='Loaded '+styles[favorite.settings.style].name+'.';
}

async function showFavorites() {
  try {
    const favorites=await accessFavorites('readonly',store=>store.getAll());
    savedFavoriteIds=new Set(favorites.map(favorite=>favorite.id));
    updateFavoriteHeart();
    favoriteList.replaceChildren();
    if (!favorites.length) {
      const empty=document.createElement('li');
      empty.textContent='No favorites saved yet.';
      favoriteList.append(empty);
      return;
    }
    favorites.sort((a,b)=>b.savedAt-a.savedAt);
    for (const favorite of favorites) {
      const {settings}=favorite;
      const name=styles[settings.style]?.name || settings.style;
      const item=document.createElement('li');
      const load=document.createElement('button');
      const details=document.createElement('small');
      const remove=document.createElement('button');
      load.type='button';
      load.className='secondary favorite-load';
      load.textContent=name;
      load.disabled=!styles[settings.style];
      const description=[finishes[settings.finish],[settings.width,settings.depth,settings.height].map(inchFraction).join(' × ')+' in'];
      if (settings.legs) description.push((favorite.category==='cubby'?cubbyLegs:variations.legs)[settings.legs]);
      if (settings.top) description.push(deskTops[settings.top] || diningTops[settings.top]);
      if (settings.apron) description.push(variations.apron[settings.apron]+' apron');
      if (settings.base && settings.base!=='open') description.push(variations.base[settings.base]);
      if (settings.drawers && settings.drawers!=='none') description.push(settings.drawers+' drawers');
      if (settings.keyboard==='yes') description.push('Keyboard tray');
      const hutch=Array.from(form.elements.rearShelf.options).find(option=>option.value===settings.rearShelf);
      if (hutch && settings.rearShelf!=='no') description.push(hutch.textContent);
      details.textContent=description.filter(Boolean).join(' · ');
      load.append(details);
      load.addEventListener('click',()=>recallFavorite(favorite));
      remove.type='button';
      remove.className='secondary';
      remove.textContent='Remove';
      remove.setAttribute('aria-label','Remove favorite '+name);
      remove.addEventListener('click',async()=>{
        remove.disabled=true;
        try {
          await accessFavorites('readwrite',store=>store.delete(favorite.id));
          await showFavorites();
          favoritePanel.querySelector('summary').focus();
          favoriteStatus.textContent='Favorite removed.';
        } catch(error) {
          remove.disabled=false;
          favoriteStatus.textContent='Could not remove this favorite.';
        }
      });
      item.append(load,remove);
      favoriteList.append(item);
    }
  } catch(error) {
    favoriteStatus.textContent='Favorites storage is unavailable.';
  }
}

favoritePanel.addEventListener('toggle',()=>{
  if (favoritePanel.open) showFavorites();
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && favoritePanel.open) {
    favoritePanel.open=false;
    favoritePanel.querySelector('summary').focus();
  }
});
favoriteButton.addEventListener('click',async()=>{
  if (!form.reportValidity()) return;
  const settings=Object.fromEntries(new FormData(form));
  const id=favoriteId(settings);
  const favorite={id,category,settings,savedAt:Date.now()};
  const remove=savedFavoriteIds.has(id);
  favoriteButton.disabled=true;
  try {
    await accessFavorites('readwrite',store=>remove?store.delete(id):store.put(favorite));
    if (remove) savedFavoriteIds.delete(id);
    else savedFavoriteIds.add(id);
    updateFavoriteHeart();
    if (favoritePanel.open) await showFavorites();
    favoriteStatus.textContent=remove?'Favorite removed.':'Favorite saved.';
  } catch(error) {
    favoriteStatus.textContent=remove?'Could not remove this favorite.':'Could not save this favorite on this device.';
  } finally {
    favoriteButton.disabled=false;
  }
});

applyPreset();
refresh();
showFavorites().finally(()=>{favoriteButton.disabled=false;});
