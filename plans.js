'use strict';

function inchFraction(value) {
  const ticks=Math.round(Math.abs(value)*32);
  const whole=Math.floor(ticks/32);
  let numerator=ticks%32, denominator=32;
  const sign=value<0 && ticks ? '-' : '';
  if(!numerator) return sign+whole;
  while(numerator%2===0) {
    numerator/=2;
    denominator/=2;
  }
  return sign+(whole?whole+' ':'')+numerator+'/'+denominator;
}

const styles = {
  foundry: { name:'The Foundry', description:'A straight apron and open base.', legs:'square', top:'square', apron:'plain', base:'open', finish:'oak' },
  ledge: { name:'The Ledge', description:'A low shelf for books and everyday essentials.', legs:'square', top:'square', apron:'plain', base:'shelf', finish:'oak' },
  timber: { name:'The Timber', description:'Thick legs, a slab top and a deep apron.', legs:'thick', top:'slab', apron:'deep', base:'open', finish:'oak' },
  deco: { name:'The Deco', description:'Clipped corners and a banded apron.', legs:'thick', top:'clipped', apron:'banded', base:'stretchers', finish:'walnut' },
  lantern: { name:'The Lantern', description:'Open slatted sides frame a low shelf.', legs:'square', top:'floating', apron:'plain', base:'slatted', finish:'maple' },
  atelier: { name:'The Atelier', description:'Tapered legs, a floating top and ribbed aprons.', legs:'tapered', top:'floating', apron:'ribbed', base:'open', finish:'walnut' },
  chabudai: { name:'The Chabudai', description:'A low floor table with a softly rounded ash slab and arched aprons.', legs:'thick', top:'roundedSlab', apron:'arched', base:'open', finish:'ash', inset:1.75, dimensions:{width:28,depth:20,height:15} },
  shoji: { name:'The Shoji', description:'Fine wooden slats, a rounded floating top and gently arched front and rear aprons.', legs:'square', top:'roundedFloating', apron:'arched', base:'slatted', finish:'maple', slatPitch:2.25, dimensions:{width:19,depth:19,height:23} },
  ishi: { name:'The Ishi', description:'An advanced cherry table with two-axis sculpted legs, an asymmetric pebble top and loose-tenon joinery.', legs:'sculpted', top:'pebble', apron:'arched', base:'open', finish:'cherry', inset:3, dimensions:{width:25,depth:21,height:23} }
};
Object.assign(styles, {
  harvest:{name:'The Harvest',description:'A rectangular dining table with substantial legs.',legs:'thick',top:'slab',apron:'plain',base:'open',finish:'oak',inset:2,dimensions:{width:72,depth:36,height:30}},
  gathering:{name:'The Gathering',description:'A rounded dining table with tapered legs.',legs:'tapered',top:'roundedSlab',apron:'arched',base:'open',finish:'walnut',inset:2,dimensions:{width:60,depth:36,height:30}},
  banquet:{name:'The Banquet',description:'A long dining table with sculpted legs and loose-tenon joinery.',legs:'sculpted',top:'clipped',apron:'deep',base:'open',finish:'cherry',inset:3,dimensions:{width:84,depth:40,height:30}},
  riverstone:{name:'The Riverstone',description:'An organic cherry table with four unequal corner curves, sculpted legs and arched aprons.',legs:'sculpted',top:'riverstone',apron:'arched',base:'open',finish:'cherry',dimensions:{width:72,depth:38,height:30}},
  ovalhouse:{name:'The Racetrack',description:'A long oak table with semicircular ends and tapered legs.',legs:'tapered',top:'racetrack',apron:'plain',base:'open',finish:'oak',dimensions:{width:78,depth:38,height:30}},
  horizon:{name:'The Horizon',description:'A modern maple table with a floating rounded top, chamfered legs and a slim reveal.',legs:'chamfered',top:'roundedFloating',apron:'plain',base:'open',finish:'maple',inset:2,dimensions:{width:72,depth:36,height:30}},
  facet:{name:'The Facet',description:'A modern walnut table with clipped corners, octagonal legs and a banded apron.',legs:'octagonal',top:'clipped',apron:'banded',base:'open',finish:'walnut',inset:2,dimensions:{width:66,depth:34,height:30}}
});
const diningStyles=['harvest','gathering','banquet','riverstone','ovalhouse','horizon','facet'];
Object.assign(styles, {
  scribe:{name:'The Scribe',description:'A simple writing desk with tapered legs and an open knee space.',legs:'tapered',top:'square',apron:'plain',base:'open',finish:'oak',inset:2,dimensions:{width:48,depth:24,height:30}},
  studio:{name:'The Studio',description:'A generous work surface with block legs and a rounded slab.',legs:'thick',top:'roundedSlab',apron:'plain',base:'open',finish:'maple',inset:2,dimensions:{width:60,depth:30,height:30}},
  executive:{name:'The Executive',description:'A sculpted walnut desk with clipped corners and arched aprons.',legs:'sculpted',top:'clipped',apron:'arched',base:'open',finish:'walnut',inset:3,dimensions:{width:66,depth:30,height:30}},
  tidal:{name:'The Tidal',description:'A cherry desk with a double-wave front, bowed rear edge and sculpted legs.',legs:'sculpted',top:'tidal',apron:'arched',base:'open',finish:'cherry',rearShelf:'no',dimensions:{width:64,depth:30,height:30}},
  drift:{name:'The Drift',description:'An asymmetric kidney-shaped walnut top over tapered legs and arched aprons.',legs:'tapered',top:'kidney',apron:'arched',base:'open',finish:'walnut',rearShelf:'no',dimensions:{width:60,depth:30,height:30}},
  willow:{name:'The Willow',description:'A wraparound crescent front, sculpted legs and an arched ash frame.',legs:'sculpted',top:'crescent',apron:'arched',base:'open',finish:'ash',rearShelf:'no',dimensions:{width:54,depth:28,height:29}},
  datum:{name:'The Datum',description:'A modern maple desk with a rounded floating top, chamfered legs and a clean apron.',legs:'chamfered',top:'roundedFloating',apron:'plain',base:'open',finish:'maple',inset:2, rearShelf:'no',dimensions:{width:56,depth:26,height:30}}
});
const deskStyles=['scribe','studio','executive','tidal','drift','willow','datum'];
const chairPresets = {
  deskchair:{name:'Standard Desk Chair',description:'A fixed-height wooden desk chair with an upright slatted back.',finish:'oak',dimensions:{width:20,depth:21,height:34}},
  petalchair:{name:'The Petal',description:'A rounded cherry seat and a high, petal-shaped crest.',finish:'cherry',dimensions:{width:21,depth:22,height:35},crest:true,radius:3},
  covechair:{name:'The Cove',description:'A curved low ash backrest paired with a softly rounded seat.',finish:'ash',dimensions:{width:23,depth:23,height:32},crest:true,radius:4,lowBack:true},
  linechair:{name:'The Line',description:'A modern walnut chair with a square seat and broad horizontal back rails.',finish:'walnut',dimensions:{width:20,depth:21,height:33},ladder:true},
  adirondack:{name:'Adirondack Chair',description:'A low outdoor chair with a sloping slatted seat, raked fan back and wide arms.',finish:'oak',dimensions:{width:30,depth:34,height:36},outdoor:true}
};
const chairStyles=Object.keys(chairPresets);
Object.assign(styles,chairPresets);

function chairDesign(style,finish,w,d,h) {
  const spec=chairPresets[style];
  const outdoor=Boolean(spec.outdoor);
  const parts=[],cuts=[];
  const add=(name,dimensions,boxes,note)=>{
    cuts.push({name,qty:boxes.length,dimensions,note});
    parts.push(...boxes.map(([x,y,z,w,d,h,shape])=>({x,y,z,w,d,h,name,...shape})));
  };
  const t=.75, leg=outdoor?2:1.5, seatHeight=outdoor?15:18;
  const inset=outdoor?3:1.25, rear=outdoor?d/4:1.25, front=d-1.25;
  const seatWidth=outdoor?w-2*inset:w;
  const x=outdoor?inset:0;
  const drop=outdoor?3:0;
  const rearSeat=seatHeight-drop;
  const run=front-rear;
  const slope=drop/run;
  const slopeLength=Math.hypot(run,drop);
  const rake=outdoor?(1-rear)/(h-rearSeat):0;
  const backHeight=h-rearSeat;
  const postX=[inset,w-inset-leg];
  const backRise=outdoor?backHeight-2:backHeight;
  add('Front leg',[seatHeight,leg,leg],postX.map(x=>[x,front-leg,0,leg,leg,seatHeight]));
  add('Rear leg',[rearSeat,leg,leg],postX.map(x=>[x,rear,0,leg,leg,rearSeat]));
  add('Seat side rail',[slopeLength,3,t],postX.map(x=>[x,rear,rearSeat-3,t,run,3,{slope}]),outdoor?'Scribe sloped rail ends in place':undefined);
  const insideWidth=w-2*(inset+leg);
  add('Front seat rail',[insideWidth,3,t],[[inset+leg,front-t,seatHeight-3,insideWidth,t,3]]);
  add('Rear seat rail',[insideWidth,3,t],[[inset+leg,rear,rearSeat-3,insideWidth,t,3]]);
  if (outdoor) {
    const pitch=run/7, slat=pitch-.25;
    add('Seat slat',[seatWidth,slat,t],Array.from({length:7},(_,i)=>[x,rear+i*pitch+.125,rearSeat+slope*(i*pitch+.125),seatWidth,slat,t,{slope}]));
  } else {
    add('Seat panel',[w,d,t],[[0,0,seatHeight,w,d,t,{seatRadius:spec.radius || 0}]],spec.radius?`Round corners to R${spec.radius} in`:undefined);
  }
  add('Back post',[Math.hypot(backRise,rake*backRise),leg,leg],postX.map(x=>[x,rear,rearSeat,leg,leg,backRise,{rake}]),outdoor?'Fit the raked joint before cutting':undefined);
  if (outdoor) {
    const widths=insideWidth/5;
    for (let i=0;i<5;i++) {
      const rise=backHeight-3-Math.abs(i-2)*1.25;
      const start=rearSeat+3;
      add('Back slat '+(i+1),[Math.hypot(rise,rake*rise),widths-.2,t],[[inset+leg+i*widths+.1,rear+leg+rake*3,start,widths-.2,t,rise,{rake,crest:Math.min(.6,rise/4)}]]);
    }
    add('Back cross rail',[insideWidth,2,t],[4,backHeight-7].map(z=>[inset+leg,rear+leg-t+rake*z,rearSeat+z,insideWidth,t,2,{rake}]));
    const armTop=seatHeight+8;
    add('Arm support',[8,leg,leg],postX.map(x=>[x,front-leg,seatHeight,leg,leg,8]));
    add('Armrest',[front-(rear+rake*(armTop-rearSeat)),4,t],[inset-1.25,w-inset-2.75].map(x=>[x,rear+rake*(armTop-rearSeat),armTop,4,front-(rear+rake*(armTop-rearSeat)),t,{seatRadius:1}]));
  } else if (spec.crest) {
    const rise=spec.lowBack?7:9;
    add('Curved backrest',[w-2*inset,rise,t],[[inset,rear+leg,h-rise,w-2*inset,t,rise,{crest:spec.lowBack?2:3.5}]],'Template the crown');
  } else {
    add('Upper back rail',[insideWidth,3,t],[[inset+leg,rear,h-3,insideWidth,t,3]]);
    if (spec.ladder) {
      add('Lower back rail',[insideWidth,3,t],[[inset+leg,rear,h-8,insideWidth,t,3]]);
    } else {
      const slatHeight=h-seatHeight-6;
      const space=insideWidth/5;
      add('Back slat',[slatHeight,1.25,t],Array.from({length:4},(_,i)=>[inset+leg+(i+1)*space-.625,rear,seatHeight+3,1.25,t,slatHeight]));
      add('Lower back rail',[insideWidth,2,t],[[inset+leg,rear,seatHeight+1,insideWidth,t,2]]);
    }
  }
  const steps=[
    'Mill straight, defect-free stock to the cut list. Dry-fit the frame on a level surface and mark all joinery from the actual parts.',
    'Join the seat rails to the legs with fitted mortise-and-tenon or loose-tenon joints. Dry-fit the back posts with reinforced joinery at the rear seat frame. Check the frame for racking before attaching the seat.',
    outdoor
      ? `Set the front seat rails at ${seatHeight} in and the rear at ${rearSeat} in. Scribe the side rail joints in place. Lay out the back posts with a ${inchFraction(rear-1)} in rearward offset over ${backHeight} in of rise. Dry-fit the back cross rails, slats and armrests before drilling. Use exterior-rated fasteners and maintain the 1/4 in drainage gaps between seat slats.`
      : 'Fasten the seat with fasteners suited to the material. Allow seasonal movement for solid wood. Secure the back rails or backrest to both back posts and ease the exposed edges.'
  ];
  if(spec.radius) steps.push(`Use a ${spec.radius} in radius at the seat corners. Make a full-size backrest template: the crown rises ${spec.lowBack?2:inchFraction(3.5)} in from the side shoulders to the center. Fair a symmetric curve through the shoulders and center and sand the template to the line.`);
  if(outdoor) steps.push('Round the back slat crowns and armrest corners, then apply an exterior finish. Use rot-resistant stock such as white oak or cedar.');
  steps.push('Check joinery, stability and load capacity before sitting. The plan gives layout dimensions and stock sizes; fit the joints to the material and hardware you use.');
  return {...spec,style,finish,w,d,h,t,l:leg,inset,parts,cuts,steps,chair:true};
}

function chairPartMesh(part) {
  const {x,y,z,w,d,h,rake=0,slope=0,seatRadius=0,crest}=part;
  let rings;
  if(crest) {
    const crown=Array.from({length:21},(_,i)=>{
      const u=1-i/20;
      return [x+w*u,z+h-crest+4*crest*u*(1-u)];
    });
    const outline=[[x,z],[x+w,z],...crown].reverse();
    rings=[y,y+d].map(depth=>outline.map(([width,height])=>[width,depth+rake*(height-z),height]));
  } else {
    const outline=footprint({...part,group:'top'},{radius:seatRadius});
    rings=[z,z+h].map(height=>outline.map(([width,depth])=>[width,depth+rake*(height-z),height+slope*(depth-y)]));
  }
  const [bottom,top]=rings;
  return [[...bottom].reverse(),top,...bottom.map((point,i)=>{
    const next=(i+1)%bottom.length;
    return [point,bottom[next],top[next],top[i]];
  })];
}

function chairProjection(part,view,model) {
  const points=chairPartMesh(part).flat().map(([x,y,z])=>
    view==='Top'?[x,y]:[view==='Side'?y:x,model.h-z]
  );
  const ordered=[...new Map(points.map(point=>[point.join(','),point])).values()]
    .sort(([ax,ay],[bx,by])=>ax-bx || ay-by);
  function half(source) {
    const hull=[];
    for(const point of source) {
      while(hull.length>=2) {
        const [a,b]=hull.slice(-2);
        if((b[0]-a[0])*(point[1]-a[1])-(b[1]-a[1])*(point[0]-a[0])>1e-8) break;
        hull.pop();
      }
      hull.push(point);
    }
    return hull.slice(0,-1);
  }
  return [...half(ordered),...half(ordered.reverse())];
}

const cubbyPresets = {
  gridcube:{name:'The Grid',description:'Classic nine-cubby organizer',dimensions:{width:36,depth:14,height:36},cols:3,rows:3,finish:'oak'},
  lowcube:{name:'The Console',description:'Low six-cubby console',dimensions:{width:48,depth:15,height:24},cols:3,rows:2,finish:'walnut'},
  towercube:{name:'The Tower',description:'Tall eight-cubby bookcase',dimensions:{width:28,depth:14,height:60},cols:2,rows:4,finish:'maple'},
  asymcube:{name:'The Mosaic',description:'Asymmetric compartments',dimensions:{width:42,depth:14,height:42},cols:3,rows:[2,3,4],finish:'cherry'},
  quartet:{name:'The Quartet',description:'Compact four-cubby organizer',dimensions:{width:28,depth:13,height:28},cols:2,rows:2,finish:'ash'},
  library:{name:'The Library',description:'Twelve cubbies in a wide grid',dimensions:{width:58,depth:14,height:44},cols:4,rows:3,finish:'oak'},
  gallery:{name:'The Gallery',description:'Wide display shelves flanked by smaller cubbies',dimensions:{width:48,depth:14,height:36},cols:3,rows:[3,2,3],bayWeights:[1,2,1],finish:'walnut'},
  folio:{name:'The Folio',description:'Tall open bay beside four smaller cubbies',dimensions:{width:36,depth:16,height:44},cols:2,rows:[1,4],bayWeights:[5,4],finish:'maple'},
  grove:{name:'The Grove',description:'Tall cathedral arches over staggered cubbies',dimensions:{width:46,depth:15,height:54},cols:3,rows:[3,2,3],bayWeights:[3,4,3],fret:'arch',finish:'oak'},
  river:{name:'The River',description:'Alternating off-center curves across unequal bays',dimensions:{width:50,depth:15,height:38},cols:3,rows:[2,3,2],bayWeights:[4,3,5],fret:'sweep',finish:'walnut'},
  bloom:{name:'The Bloom',description:'Double scallops over wide and narrow compartments',dimensions:{width:48,depth:14,height:44},cols:3,rows:[3,2,4],bayWeights:[3,5,3],fret:'scallop',finish:'cherry'}
};
const cubbyStyles = Object.keys(cubbyPresets);
for (const [key, preset] of Object.entries(cubbyPresets)) {
  styles[key] = {legs:'none',top:'square',apron:'plain',base:'open',...preset};
}

const shapedLegs = {
  chamfered:{label:'Chamfered',note:'Chamfer the exposed section 1/8 in'},
  octagonal:{label:'Octagonal',note:'Cut four equal facets on the exposed section'}
};
const cubbyLegs = {none:'No legs',square:'Square feet',chamfered:'Chamfered feet',octagonal:'Octagonal feet'};

function cubbyFretProfile(part,segments=32) {
  const flat=Math.min(.5,part.w/8);
  const span=part.w-2*flat;
  const rise=part.h-.5;
  const profile=Array.from({length:segments+1},(_,index)=>{
    const u=index/segments;
    const t=part.mirror?1-u:u;
    const peak=part.fret==='sweep'?.68:.5;
    const phase=t<peak?t/peak/2:.5+(t-peak)/(1-peak)/2;
    const angle=part.fret==='scallop'?2*Math.PI*t:Math.PI*phase;
    const exponent=part.fret==='arch'?1.5:2;
    return [flat+span*u,rise*Math.abs(Math.sin(angle))**exponent];
  });
  return [[0,0],...profile,[part.w,0]];
}

function cubbyDesign(style,finish,w,d,h,legs,desktop=false) {
 const spec=styles[style], t=.75, b=.25, depth=d-b, parts=[],cuts=[];
 const add=(name,dimensions,boxes)=>{cuts.push({name,qty:boxes.length,dimensions});parts.push(...boxes.map(([x,y,z,w,d,h],index)=>({x,y,z:z+footHeight,w,d,h,index,name,group:'cabinet'})));};
 const footHeight=legs==='none'?0:4;
 const cabinetHeight=h-footHeight;
 const inner=cabinetHeight-2*t;
 const clearWidth=w-(spec.cols+1)*t;
 const weights=spec.bayWeights || Array(spec.cols).fill(1);
 const totalWeight=weights.reduce((sum,weight)=>sum+weight,0);
 const dividers=[];
 const fretSteps=[];
 let x=t;
 add('Cabinet side',[cabinetHeight,depth,t],[[0,b,0,t,depth,cabinetHeight],[w-t,b,0,t,depth,cabinetHeight]]);
 add('Top and bottom',[w-2*t,depth,t],[[t,b,0,w-2*t,depth,t],[t,b,cabinetHeight-t,w-2*t,depth,t]]);
 const bays=weights.map((weight,index)=>{
   let width=clearWidth*weight/totalWeight;
   if(spec.bayWeights) {
     // Use sixteenth-inch cuts and let the final bay take the remainder.
     width=index===spec.cols-1 ? w-t-x : Math.round(width*16)/16;
   }
   const bay={x,width};
   x+=width;
   if(index<spec.cols-1) dividers.push([x,b,t,t,depth,inner]);
   x+=t;
   return bay;
 });
 add('Vertical divider',[inner,depth,t],dividers);
 bays.forEach(({x,width},index)=>{
   const rows=Array.isArray(spec.rows)?spec.rows[index]:spec.rows;
   const gap=(inner-(rows-1)*t)/rows;
   const shelves=Array.from({length:rows-1},(_,i)=>[x,b,t+(i+1)*gap+i*t,width,depth,t]);
   const bay='Bay '+(index+1);
   if(shelves.length) add(bay+' shelves',[width,depth,t],shelves);
   if(!spec.fret) return;
   const height=Math.min(4,Math.floor(gap*.42*16)/16);
   const name=bay+' curved valance';
   const mirror=index%2===1;
   cuts.push({name,qty:rows,dimensions:[width,height,t],note:'Shape lower edge from template'});
   for(let row=0;row<rows;row++) {
     const openingTop=t+gap+row*(gap+t);
     parts.push({x,y:d-t,z:footHeight+openingTop-height,w:width,d:t,h:height,name,group:'cubbyFret',fret:spec.fret,mirror});
   }
   const stations=cubbyFretProfile(parts.at(-1),16).map(pair=>'('+pair.map(inchFraction).join(', ')+')');
   fretSteps.push(`${bay}: mark the shelf undersides at ${shelves.map(shelf=>inchFraction(shelf[2])).join(', ')} in above the cabinet body's bottom edge. On each valance blank, mark these (distance from left, rise from lower edge) coordinates in inches: ${stations.join(' ')}. Fair a smooth line through the marks, cut on the waste side and sand to the line. Use the first piece as the template for the remaining blanks in this bay.`);
 });
 add('Plywood back',[w,cabinetHeight,b],[[0,0,0,w,b,cabinetHeight]]);
 const footSteps=[];
 if(footHeight) {
   const size=2.5, inset=1;
   cuts.push({name:'Foot',qty:4,dimensions:[footHeight,size,size],note:shapedLegs[legs]?.note});
   for (const x of [inset,w-inset-size]) {
     for (const y of [inset,d-inset-size]) {
       parts.push({x,y,z:0,w:size,d:size,h:footHeight,group:'legs'});
     }
   }
   if(shapedLegs[legs]) footSteps.push(legShapingStep(legs,size,footHeight-1,0));
   footSteps.push('Fit hardwood mounting blocks inside all four bottom corners, secured to the bottom and sides. Mount each foot below a block with load-rated furniture-leg hardware fastened through the bottom into the block.');
 }
 return {...spec,style,finish,legs,legShapeTop:footHeight-1,legShapeBottom:0,w,d,h,t,l:0,inset:0,parts,cuts,base:'open',apron:'plain',cabinet:true,steps:['Cut the panels from 3/4 in cabinet plywood and the back from 1/4 in plywood. Dimensions are finished sizes; verify actual stock thickness and adjust before cutting.','Assemble the outer frame with suitable cabinet screws and glue or dowels. Check diagonals for square.','Fit full-height dividers and individual shelves using suitable cabinet joinery. Check shelf spans and anticipated loads; add reinforcement if required.',...fretSteps,...(spec.fret?['Dry-fit the valances flush with the front edges of the cabinet and directly below the shelf or top panel above each opening. Glue the straight upper edges to those panels and clamp until cured. Keep the curved edges clear of fasteners.']:[]),'Attach the back panel securely to the frame and dividers. Sand and finish.',...footSteps,desktop
   ? 'Center the hutch across the desktop with its back edge 4 in from the rear desktop edge. Secure it to the desktop with movement-compatible fasteners, then anchor the assembly to suitable wall framing with rated anti-tip hardware. Verify stability and loading before use.'
   : 'Anchor the unit to suitable wall framing with rated anti-tip hardware before use. Verify stability and load capacity; do not climb or sit on the unit.']};
}
const finishes = { oak:'Oak', walnut:'Walnut', maple:'Maple', cherry:'Cherry', ash:'Ash' };
const variations = {
  legs: {square:'Square', thick:'Block', tapered:'Tapered', sculpted:'Sculpted',chamfered:shapedLegs.chamfered.label,octagonal:shapedLegs.octagonal.label},
  top: {square:'Straight edge', slab:'Thick slab', clipped:'Clipped corners', floating:'Floating reveal', roundedSlab:'Rounded slab', roundedFloating:'Rounded floating top', pebble:'Asymmetric pebble'},
  apron: {plain:'Plain', deep:'Deep', banded:'Banded', ribbed:'Ribbed', arched:'Arched'},
  base: {open:'Open', shelf:'Solid shelf', stretchers:'Low stretchers', slatted:'Slatted sides + shelf'}
};

const diningTops = {...variations.top,riverstone:'Asymmetric rounded slab',racetrack:'Racetrack slab'};

const curvedDesktops = {
  crescent:{label:'Crescent scoop',lobes:[[.1,.9,1]]},
  wave:{label:'Double wave',lobes:[[.06,.54,.7],[.46,.94,1]]},
  offset:{label:'Offset scoop',lobes:[[.28,.94,1]]},
  tidal:{label:'Tidal wave',lobes:[[0,.5,.85],[.45,1,1]],rearLobes:[[0,1,.65]]},
  kidney:{label:'Asymmetric kidney',lobes:[[.08,.94,1]],rearLobes:[[0,.52,.6],[.49,1,.95]]}
};
const deskTops = {...variations.top,...Object.fromEntries(
  Object.entries(curvedDesktops).map(([key,{label}])=>[key,label])
)};

function desktopEdges(profile,w,d,segments=64) {
  const frontMax=Math.min(3,d/10);
  const rearMax=Math.min(2,d/14);
  const setback=(lobes,fraction)=>lobes.reduce((sum,[start,end,weight])=>{
    if(fraction<=start || fraction>=end) return sum;
    const t=(fraction-start)/(end-start);
    return sum+weight*16*t*t*(1-t)*(1-t);
  },0);
  const front=[],rear=[];
  for(let index=0;index<=segments;index++) {
    const fraction=index/segments;
    front.push([w*fraction,d-frontMax*setback(profile.lobes,fraction)]);
    rear.push([w*fraction,rearMax*setback(profile.rearLobes || [],fraction)]);
  }
  return {front,rear};
}

function design({ style, finish, legs, top, apron, base, width:w, depth:d, height:h, drawers='none', keyboard=false, rearShelf='cubby' }) {
  if(chairStyles.includes(style)) return chairDesign(style,finish,w,d,h);
  if(cubbyStyles.includes(style)) return cubbyDesign(style,finish,w,d,h,Object.hasOwn(cubbyLegs,legs)?legs:'none');
  const spec = styles[style];
  const sculpted = legs==='sculpted', pebble = top==='pebble', tenons = style==='ishi' || diningStyles.includes(style) || deskStyles.includes(style);
  const desk = deskStyles.includes(style);
  const diningTable = diningStyles.includes(style);
  const dining = diningTable || desk;
  // Corner radii are ordered rear right, front right, front left, rear left.
  const cornerRadii = diningTable && top==='racetrack' ? Array(4).fill(d/2)
    : diningTable && top==='riverstone' ? [.42,.23,.37,.14].map(fraction=>Math.round(d*fraction*4)/4)
    : null;
  const curveInset = cornerRadii ? Math.ceil((Math.max(...cornerRadii)*(1-Math.SQRT1_2)+.5)*4)/4 : 0;
  const desktopCurve=desk ? curvedDesktops[top] : undefined;
  const l = dining ? (legs==='thick'?3.5:3) : sculpted?2.25:legs==='thick'?2.5:legs==='tapered'?2:1.5;
  const t = desktopCurve || cornerRadii || ['slab','roundedSlab','pebble'].includes(top)?1:.75, lift = ['floating','roundedFloating'].includes(top)?.375:0;
  const a = ['deep','ribbed'].includes(apron)?4:3.5;
  const inset = Math.max(spec.inset || 1,desktopCurve?4:0,pebble?3:0,curveInset), board = dining?1.25:.75, rail = 2.5, shelfTop = 6;
  const radius = top.startsWith('rounded')?Math.min(4.5,3*inset-.25):0;
  const arch = apron==='arched'?1:0;
  const archSide = base==='slatted'?0:arch;
  const clip = top==='clipped'?1.5:0;
  const taperStart = legs==='tapered'?10:0, toe = 1;
  const shelf = ['shelf','slatted'].includes(base);
  const sideRails = ['stretchers','slatted'].includes(base);
  const gapX = w-2*(inset+l), gapY = d-2*(inset+l);
  const legHeight = h-t-lift;
  const curveHeight = sculpted?legHeight-a-1:0;
  const legShapeTop=legHeight-a-1;
  const legShapeBottom=shelf || sideRails ? shelfTop : 0;
  const shelfY = inset+l-board, shelfDepth = gapY+2*board;
  const parts = [], cuts = [];
  const add = (name, dimensions, group, boxes, note='') => {
    cuts.push({ name, qty:boxes.length, dimensions, note });
    parts.push(...boxes.map(([x,y,z,w,d,h],index) => ({ x,y,z,w,d,h, name, group,index })));
  };
  add('Leg', [legHeight,l,l], 'legs', [inset,w-inset-l].flatMap(x =>
    [inset,d-inset-l].map(y => [x,y,0,l,l,legHeight])),
    sculpted?'Sculpt two faces':taperStart?'1 in square foot; taper at 10 in':shapedLegs[legs]?.note || '');
  add('Front / rear apron', [gapX,a,board], 'apronX', [inset,d-inset-board].map(y =>
    [inset+l,y,legHeight-a,gapX,board,a]),arch?'1 in arch rise':'');
  add('Side apron', [gapY,a,board], 'apronY', [inset,w-inset-board].map(x =>
    [x,inset+l,legHeight-a,board,gapY,a]),archSide?'1 in arch rise':'');
  if (shelf || sideRails) {
    add(shelf?'Shelf rail':'Front / rear stretcher',[gapX,rail,board],'railX',
      [shelfY,d-shelfY-board].map(y=>[inset+l,y,shelfTop-board-rail,gapX,board,rail]));
  }
  if (shelf) {
    add('Plywood shelf',[gapX,shelfDepth,board],'shelf',[[inset+l,shelfY,shelfTop-board,gapX,shelfDepth,board]]);
  }
  if (sideRails) {
    add('Side stretcher',[gapY,rail,board],'railY',
      [inset+l-board,w-inset-l].map(x=>[x,inset+l,shelfTop-board-rail,board,gapY,rail]));
  }
  const slatCount = Math.max(3,Math.floor(gapY/(spec.slatPitch || 3)));
  const slatSpacing = (gapY-slatCount*board)/(slatCount+1);
  if (base==='slatted') {
    const slatHeight = legHeight-a-(shelfTop-board);
    // The upper and lower side rails share the inner edge of the legs at the slats.
    for (const part of parts.filter(p=>p.group==='apronY')) part.x = part.index?w-inset-l:inset+l-board;
    add('Side slat',[slatHeight,board,board],'slats',[inset+l-board,w-inset-l].flatMap(x=>
      Array.from({length:slatCount},(_,i)=>[x,inset+l+slatSpacing+i*(slatSpacing+board),shelfTop-board,board,board,slatHeight])),
      slatCount+' per side');
  }
  if (apron==='banded' || apron==='ribbed') {
    const faceHeight = apron==='banded'?.5:2.5;
    const z = legHeight-a+.5, thickness = .25;
    const frontY = d-inset, sideX = base==='slatted'?w-inset-l+board:w-inset;
    const rearY = inset-thickness, farX = (base==='slatted'?inset+l-board:inset)-thickness;
    if (apron==='banded') {
      add('Long apron band',[gapX,faceHeight,thickness],'trimX',
        [rearY,frontY].map(y=>[inset+l,y,z,gapX,thickness,faceHeight]));
      add('Side apron band',[gapY,faceHeight,thickness],'trimY',
        [farX,sideX].map(x=>[x,inset+l,z,thickness,gapY,faceHeight]));
    } else {
      const rib = .5;
      const positions = length => {
        const count = Math.max(4,Math.floor(length/1.5));
        const space = (length-count*rib)/(count+1);
        return Array.from({length:count},(_,i)=>space+i*(space+rib));
      };
      add('Apron rib',[faceHeight,rib,thickness],'trimX',[rearY,frontY].flatMap(y=>
        positions(gapX).map(x=>[inset+l+x,y,z,rib,thickness,faceHeight])));
      add('Side apron rib',[faceHeight,rib,thickness],'trimY',[farX,sideX].flatMap(x=>
        positions(gapY).map(y=>[x,inset+l+y,z,thickness,rib,faceHeight])));
    }
  }
  if (lift) {
    add('Reveal spacer',[l,l,lift],'spacer',[inset,w-inset-l].flatMap(x=>
      [inset,d-inset-l].map(y=>[x,y,legHeight,l,l,lift])));
  }
  add('Tabletop',[w,d,t],'top',[[0,0,h-t,w,d,t]],cornerRadii?'Lay out rounded outline':desktopCurve?'Template curved edges':pebble?'Lay out pebble outline':radius?`R${inchFraction(radius)} in corners`:clip?'Clip all corners 1 1/2 × 1 1/2 in':'');

  const accessories=[];
  const cubbyHutchStyle=typeof rearShelf==='string' && rearShelf.startsWith('cubby-')
    ? rearShelf.slice('cubby-'.length) : null;
  if (desk && cubbyStyles.includes(cubbyHutchStyle)) {
    const spec=cubbyPresets[cubbyHutchStyle];
    const rows=Math.max(...[spec.rows].flat());
    const width=w-2*inset-4;
    const hutch=cubbyDesign(cubbyHutchStyle,finish,width,8,rows*4.5+(rows+1)*.75,'none',true);
    const x=(w-width)/2;
    parts.push(...hutch.parts.map(part=>({
      ...part,x:part.x+x,y:part.y+4,z:part.z+h,hutch:true
    })));
    cuts.push(...hutch.cuts.map(cut=>({...cut,name:'Hutch '+cut.name})));
    accessories.push(`Build the ${spec.name} desktop hutch from its dedicated cut list. Check the cabinet diagonals for square and dry-fit it on the desktop.`,...hutch.steps);
  } else if (desk && rearShelf && rearShelf!=='no') {
    const sw=w-2*inset-4, sd=8, st=.75, sx=(w-sw)/2, sy=4;
    const mode=rearShelf===true||rearShelf==='yes'?'cubby':rearShelf;
    const shelf=(name,x,z,width)=>add(name,[width,sd,st],'rearShelf',[[x,sy,h+z,width,sd,st]]);
    const upright=(name,x,height)=>add(name,[height,sd,st],'rearShelf',[[x,sy,h,st,sd,height]]);
    const back=(height)=>add('Hutch plywood back',[sw,height,.25],'rearShelf',[[sx,sy-.25,h,sw,.25,height]]);
    if(mode==='riser') {
      [sx,sx+(sw-st)/2,sx+sw-st].forEach(x=>upright('Riser support',x,5));
      shelf('Riser top',sx,5,sw); back(5);
    } else if(mode==='open') {
      const sh=15;
      [sx,sx+(sw-st)/2,sx+sw-st].forEach(x=>upright('Open shelf upright',x,sh));
      const clear=(sw-3*st)/2;
      [sx+st,sx+(sw+st)/2].forEach(x=>shelf('Open intermediate shelf',x,7,clear));
      shelf('Open hutch top',sx,sh,sw); back(sh);
    } else if(mode==='asymmetric') {
      const sh=15, split=sx+Math.round(sw*.38*4)/4;
      [sx,split,sx+sw-st].forEach(x=>upright('Asymmetric upright',x,sh));
      const left=split-sx-st,right=sx+sw-st-split-st;
      [4.5,9.5].forEach(z=>shelf('Small organizer shelf',sx+st,z,left));
      shelf('Wide organizer shelf',split+st,7,right);
      shelf('Asymmetric hutch top',sx,sh,sw); back(sh);
    } else if(mode==='stepped') {
      const split=sx+Math.round(sw*.5*4)/4;
      upright('Low end upright',sx,7); upright('Center upright',split,15); upright('Tall end upright',sx+sw-st,15);
      shelf('Low shelf',sx,7,split-sx);
      shelf('Tall intermediate shelf',split+st,7,sx+sw-st-split-st);
      shelf('Tall top',split,15,sx+sw-split);
      add('Low plywood back',[split-sx,7,.25],'rearShelf',[[sx,sy-.25,h,split-sx,.25,7]]);
      add('Tall plywood back',[sx+sw-split,15,.25],'rearShelf',[[split,sy-.25,h,sx+sw-split,.25,15]]);
    } else {
      const sh=15,bays=sw>=44?4:3,clear=(sw-(bays+1)*st)/bays;
      const uprights=Array.from({length:bays+1},(_,i)=>sx+i*(clear+st));
      uprights.forEach(x=>upright('Cubby upright',x,sh));
      uprights.slice(0,-1).forEach(x=>shelf('Cubby intermediate shelf',x+st,7,clear));
      shelf('Cubby hutch top',sx,sh,sw); back(sh);
    }
    accessories.push('Rear desktop shelving ('+mode+'): use the cut list and model to lay out the uprights and shelves. Assemble with suitable cabinet joinery, checking square. Attach the plywood back to resist racking. Secure the unit to the desktop with movement-compatible fasteners; verify anchorage, stability and load capacity before use.');
  }
  if (desk && (drawers!=='none' || keyboard)) {
    const front=d-inset-board, back=inset+board, available=front-back;
    const bottom=legHeight-a, dw=Math.min(12,Math.floor(gapX/3*4)/4), dd=Math.min(16,Math.floor((available-1)*4)/4);
    const drawerSides=drawers==='both'?['left','right']:drawers==='none'?[]:[drawers];
    for(const side of drawerSides) {
      const x=side==='left'?inset+l: w-inset-l-dw, y=front-dd, z=bottom-5;
      const prefix=side==='left'?'Left drawer':'Right drawer';
      add(prefix+' cabinet side',[dd,5,.75],'accessory',[[x,y,z,.75,dd,5],[x+dw-.75,y,z,.75,dd,5]]);
      add(prefix+' cabinet cross rail',[dw-1.5,2,.75],'accessory',[[x+.75,y,z+4.25,dw-1.5,2,.75],[x+.75,front-2,z+4.25,dw-1.5,2,.75]]);
      const bw=dw-2.5, bx=x+1.25, by=y+.5, bd=dd-1;
      add(prefix+' box side',[bd,3,.5],'accessory',[[bx,by,z+.5,.5,bd,3],[bx+bw-.5,by,z+.5,.5,bd,3]]);
      add(prefix+' box end',[bw-1,3,.5],'accessory',[[bx+.5,by,z+.5,bw-1,.5,3],[bx+.5,by+bd-.5,z+.5,bw-1,.5,3]]);
      add(prefix+' bottom',[bw,bd,.25],'accessory',[[bx,by,z+.25,bw,bd,.25]]);
      add(prefix+' face',[dw- .25,4,.75],'accessory',[[x+.125,front,z+.25,dw-.25,.75,4]]);
      accessories.push(prefix+': assemble the cabinet sides and cross rails, fasten securely to the underside of the desk with movement-compatible fasteners, then assemble the drawer box and attach its bottom. Fit a pair of side-mount slides requiring 1/2 in clearance per side; choose a slide length no greater than '+inchFraction(bd)+' in and verify manufacturer dimensions before cutting. Attach the face and a pull.');
    }
    if(keyboard) {
      const free=gapX-drawerSides.length*dw, tw=Math.min(26,Math.floor((free-2)*4)/4), td=Math.min(12,available-1);
      const left=inset+l+(drawerSides.includes('left')?dw:0), x=left+(free-tw)/2, y=front-td, z=bottom-3;
      add('Keyboard tray',[tw,td,.75],'accessory',[[x,y,z,tw,td,.75]]);
      add('Keyboard slide mounting cleat',[td,3,.75],'accessory',[[x-1.25,y,z,.75,td,3],[x+tw+.5,y,z,.75,td,3]]);
      accessories.push('Keyboard tray: mount the two cleats securely below the desk, leaving 1/2 in clearance on each side of the tray for compatible slides. Fit the slides according to their instructions and verify extension, knee clearance and screw lengths. The preview shows the tray closed.');
    }
  }
  if (tenons) cuts.push({name:'Hardwood loose tenon',qty:8,dimensions:[1.125,1.25,.25],note:'Fit to routed mortises'});

  const steps = [
    'Mill the parts to finished size. Use straight, dry stock. Cut the tabletop from a glued-up hardwood panel or furniture-grade plywood of the specified thickness.'
  ];
  if (dining) steps.push('Large furniture prototype: verify apron stiffness, joint strength, seating clearance and resistance to racking for the chosen span and wood before building. Add engineered reinforcement if needed.');
  if (sculpted) steps.push(`Lay out the sculpted leg on both outward-facing faces. Keep the inside corner straight. Mark the transition ${inchFraction(curveHeight)} in above the floor. Divide the distance from the transition to the foot into four equal sections. Set the outer-edge setbacks at the five marks to 0, 1/4, 7/8, 1 1/8 and 3/4 in. Mark two mirrored pairs. Cut one profile on a bandsaw, tape the offcut back in place to support the second cut, then fair the surfaces with a rasp and spokeshave.`);
  if (pebble) {
    const coordinates = Array.from({length:24},(_,i)=>pebblePoint(w,d,i*Math.PI/12)
      .map(inchFraction).join(', '));
    steps.push(`Draw a full-size ${inchFraction(w)} x ${inchFraction(d)} in rectangle on template stock. With the origin at the lower left and depth measured upward, plot these (width, depth) coordinates in inches: ${coordinates.map(pair=>'('+pair+')').join(' ')}. Fair the dots with a flexible batten, cut and sand the template, then trace it onto the top. Rough-cut outside the line and flush-trim to the template in shallow passes.`);
  }
  if (desktopCurve) {
    const {front,rear}=desktopEdges(desktopCurve,w,d,16);
    const stations=(edge,setback)=>edge.map(([x,y])=>
      `(${inchFraction(x)}, ${inchFraction(setback(y))})`
    ).join(' ');
    steps.push(`Make a full-size template from the ${inchFraction(w)} x ${inchFraction(d)} in blank. Keep both side edges straight. Plot each pair as distance from the left end and setback from the original edge, in inches. Front edge: ${stations(front,y=>d-y)}.`);
    if(desktopCurve.rearLobes) steps.push(`Rear edge: ${stations(rear,y=>y)}. Measure from the straight rear edge of the blank.`);
    steps.push(`Fair the marked edges with a flexible batten. ${desktopCurve.rearLobes?'':'Keep the rear edge straight. '}Cut outside the line, sand the template to shape, then use it to flush-trim the desktop in shallow passes.`);
  }
  if (shapedLegs[legs]) steps.push(legShapingStep(legs,l,legShapeTop,legShapeBottom));
  if (taperStart) steps.push('Mark 10 in above the floor on each leg. On the two outward-facing sides, taper from that mark to leave a 1 x 1 in foot. Keep both inward-facing sides straight and mark the legs as mirrored pairs before cutting.');
  if (clip) steps.push('Mark 1 1/2 in from each corner along both edges of the top, then cut between those marks to make four 45-degree clips.');
  if (cornerRadii) {
    if (top==='racetrack') {
      steps.push(`Mark the line halfway across the blank depth. Mark the two arc centers on this line, each ${inchFraction(d/2)} in from its nearest end. Strike a ${inchFraction(d/2)} in radius semicircle at each end and keep the long edges tangent and straight between them. Cut to the waste side and fair both ends to the lines.`);
    } else {
      steps.push(`On the rectangular blank, mark these corner radii in inches: rear right ${inchFraction(cornerRadii[0])}, front right ${inchFraction(cornerRadii[1])}, front left ${inchFraction(cornerRadii[2])}, rear left ${inchFraction(cornerRadii[3])}. At each corner mark its center one radius in from both edges. Draw the quarter-circle tangent to the edges, cut to the waste side and fair to the line.`);
    }
  }
  if (radius) steps.push(`Round the four tabletop corners to a ${inchFraction(radius)} in radius. Mark the arc center that same distance in from both adjacent edges, then draw a quarter-circle tangent to the edges. Cut to the waste side and sand to the line.`);
  if (arch) steps.push(`Shape the lower edge of the front and rear aprons${archSide?' and both side aprons':''}. Leave the first and last 1 1/4 in flat for the joints. Divide the span between those marks into quarters. Mark rises of 0, 3/4, 1, 3/4 and 0 in from the lower edge. Fair a smooth curve through the marks, cut and sand to the line.`);
  if (tenons) steps.push('Route one 1/4 x 1 1/4 in mortise 5/8 in deep in each apron end and its mating leg. Center the mortise through the apron thickness and mark its center 1 3/4 in below the apron top. Route the leg mortises while the blanks are square, before sculpting. Round the tenon edges to fit the router-bit corners and dry-fit each joint.');
  steps.push((tenons?'Dry-fit the loose-tenon joints with the apron tops flush with the leg tops and the apron outer faces flush with the leg outer faces.':'Drill two pocket holes at each apron end on the inside face. Follow your jig settings for 3/4 in stock. Keep apron tops flush with leg tops and apron outer faces flush with leg outer faces.')
    +(base==='slatted'?' Set the SIDE aprons inward instead: their inner faces must align with the inner edges of the legs and side stretchers.':''));
  if (base==='slatted') steps.push('Make each slatted side as a subassembly. Attach '+slatCount+' slats evenly between its lower stretcher and upper apron using glue and centered dowels. '+(tenons?'Use the loose tenons at the upper aprons and pocket screws at the lower rails.':'Pocket-screw the rails to the legs.')+' Use a scrap spacer to keep the gaps even.');
  steps.push((tenons?'Glue and clamp the loose-tenon joints on a flat surface.':'Assemble the four-sided frame with pocket screws and clamp it on a flat surface.')+' Check that both diagonals match and that all four feet sit flat.');
  if (shelf || sideRails) steps.push('Set lower rail tops 5 1/4 in above the floor. Each rail’s inward-facing edge aligns with the inward-facing leg edges. Pocket-screw rails between legs.'
    +(shelf?' Dry-fit the shelf before attaching the top. Lower it onto the front and rear rails and glue it in place. In a slatted frame, the side stretchers and slats sit outside the shelf.':''));
  if (apron==='banded' || apron==='ribbed') steps.push('Glue the '+(apron==='banded'?'bands':'ribs')+' to the outward apron faces, 1/2 in above the apron bottoms. '+(apron==='ribbed'?'Space them evenly with equal gaps at both ends, using the separate front/rear and side quantities.':'Keep each band flush with the ends of its apron.'));
  if (cornerRadii) steps.push(`On the underside of the tabletop blank, mark a frame reference rectangle ${inchFraction(inset)} in in from each original edge. Align the outside of the legs and aprons to those marks when fitting the frame.`);
  steps.push(lift
    ? `Fasten the four reveal spacers over the legs, flush with the leg edges. Center the top over the frame${pebble||desktopCurve||cornerRadii?' using the blank centerlines':` for a ${inchFraction(inset)} in overhang`}. Attach it with slotted tabletop brackets mounted to the aprons and spaced off the frame by 3/8 in. Use short screws and account for wood movement with a solid top.`
    : `Center the top over the frame${pebble||desktopCurve||cornerRadii?' using the blank centerlines':` for a ${inchFraction(inset)} in overhang`}. Attach it from below using tabletop fasteners. Choose hardware that allows seasonal movement for solid wood and verify screw length against the top thickness.`);
  steps.push(...accessories);
  steps.push('Ease exposed edges, sand and finish according to the product directions.');
  return { ...spec, style,finish,legs,top,apron,base,w,d,h,l,t,a,clip,radius,cornerRadii,arch,archSide,sculpted,pebble,desktopCurve,tenons,curveHeight,lift,toe,taperStart,legShapeTop,legShapeBottom,inset,board,rail,shelfTop,legHeight,parts,cuts,steps,shelf,
    description: finish===spec.finish && Object.keys(variations).every(key=>({legs,top,apron,base})[key]===spec[key])
      ?spec.description:[variations.legs[legs]+' legs',(diningTable?diningTops:deskTops)[top],variations.base[base]].join(' · ') };
}

function pebblePoint(w,d,angle) {
  const c = Math.cos(angle), s = Math.sin(angle);
  const exponent = 2/(4.25+.45*Math.sin(angle+.55));
  return [w*(1+Math.sign(c)*Math.pow(Math.abs(c)<1e-12?0:Math.abs(c),exponent))/2,
    d*(1+Math.sign(s)*Math.pow(Math.abs(s)<1e-12?0:Math.abs(s),exponent))/2];
}

function legCurve(height) {
  const setbacks = [0,.25,.875,1.125,.75];
  return setbacks.slice(0,-1).flatMap((start,section)=>Array.from({length:8},(_,i)=>{
    const t = i/8, eased=t*t*(3-2*t);
    return [height*(1-(section+t)/4),start+(setbacks[section+1]-start)*eased];
  })).concat([[0,setbacks[4]]]);
}

function legChamfer(style,size) {
  return style==='chamfered' ? .125 : Math.round(size*(1-Math.SQRT1_2)*16)/16;
}

function legShapingStep(style,size,top,bottom) {
  return `Mark the exposed section from ${inchFraction(bottom)} to ${inchFraction(top)} in above the floor. Cut back all four corners by ${inchFraction(legChamfer(style,size))} in along each adjoining face. Blend the facets over the last 1/2 in at each transition to square stock. Keep the apron, rail and mounting faces square.`;
}

function legSections(part,model) {
  const {x,y,w,d,h}=part;
  const {legShapeTop:top,legShapeBottom:bottom}=model;
  const c=legChamfer(model.legs,w);
  const square=[[x,y],[x+w-c,y],[x+w,y],[x+w,y+d-c],[x+w,y+d],[x+c,y+d],[x,y+d],[x,y+c]];
  // Each octagon corner maps to its nearest point along the square perimeter.
  const clip=[[x+c,y],[x+w-c,y],[x+w,y+c],[x+w,y+d-c],[x+w-c,y+d],[x+c,y+d],[x,y+d-c],[x,y+c]];
  const transition=Math.min(.5,(top-bottom)/3);
  return [
    ...(bottom>0 ? [[0,square],[bottom,square],[bottom+transition,clip]] : [[0,clip]]),
    [top-transition,clip],[top,square],[h,square]
  ];
}

function footprint(part, model) {
  const {x,y,w,d,group} = part;
  if (group==='top' && model.desktopCurve) {
    const {front,rear}=desktopEdges(model.desktopCurve,w,d);
    const back=model.desktopCurve.rearLobes?rear:[rear[0],rear.at(-1)];
    return [...back,...front.reverse()];
  }
  if (group==='top' && model.pebble) return Array.from({length:96},(_,i)=>pebblePoint(w,d,i*Math.PI/48));
  const radii=group==='top' && (model.cornerRadii || (model.radius && Array(4).fill(model.radius)));
  if (radii) {
    const [rr,fr,fl,rl]=radii;
    const centers=[[x+w-rr,y+rr],[x+w-fr,y+d-fr],[x+fl,y+d-fl],[x+rl,y+rl]];
    return centers.flatMap(([cx,cy],corner)=>Array.from({length:13},(_,step)=>{
      const angle=(corner-1+step/12)*Math.PI/2;
      const radius=radii[corner];
      return [cx+radius*Math.cos(angle),cy+radius*Math.sin(angle)];
    })).filter((point,index,points)=>index===0 || Math.hypot(point[0]-points[index-1][0],point[1]-points[index-1][1])>1e-8);
  }
  const c = group==='top'?model.clip:0;
  return c?[[x+c,y],[x+w-c,y],[x+w,y+c],[x+w,y+d-c],[x+w-c,y+d],[x+c,y+d],[x,y+d-c],[x,y+c]]
    :[[x,y],[x+w,y],[x+w,y+d],[x,y+d]];
}

function lowerEdgeProfile(part, model) {
  if (part.group==='cubbyFret') return cubbyFretProfile(part);
  const side = part.group==='apronY';
  const rise = side?model.archSide:part.group==='apronX'?model.arch:0;
  if (!rise) return null;
  const length = side?part.d:part.w;
  const flat = 1.25;
  return [[0,0],...Array.from({length:25},(_,index)=>{
    const fraction = index/24;
    return [flat+(length-2*flat)*fraction,4*rise*fraction*(1-fraction)];
  }),[length,0]];
}

function drawing(model, view) {
  const {w,d,h,t,l,inset} = model;
  const top = view === 'Top', side = view === 'Side';
  const extra=Math.max(0,...model.parts.map(p=>p.z+p.h-h));
  const width = side ? d : w, height = top ? d : h+extra;
  const scale = Math.min(128 / width, 100 / height);
  const x = (190-width*scale)/2, y = 31 + (100-height*scale)/2;
  const items = [];
  const rect = (x,y,w,h,fill = '#dce7dc', dash = false) =>
    items.push({ type:'rect', x,y,w,h,fill,dash });
  const line = (x,y,x2,y2) => items.push({ type:'line', x,y,x2,y2 });
  const label = (x,y,text,center = true) => items.push({ type:'label', x,y,text,center });
  const piece = (px,py,pw,ph,fill,dash) => rect(x+px*scale,y+(py+(top?0:extra))*scale,pw*scale,ph*scale,fill,dash);
  const polygon = (points,fill) => items.push({type:'polygon', points:points.map(([px,py])=>[x+px*scale,y+(py+(top?0:extra))*scale]),fill});
  label(12,17,view.toUpperCase(),false);
  function drawLegFacets(position,width) {
    const c=legChamfer(model.legs,width);
    const top=model.legShapeTop, bottom=model.legShapeBottom;
    const transition=Math.min(.5,(top-bottom)/3);
    for(const offset of [c,width-c]) {
      const px=x+(position+offset)*scale;
      line(px,y+(h-top+transition+extra)*scale,px,y+(h-(bottom?bottom+transition:0)+extra)*scale);
    }
  }
  if(model.chair) {
    const ordered=[...model.parts].sort((a,b)=>top?a.z-b.z:side?a.x-b.x:a.y-b.y);
    for(const part of ordered) polygon(chairProjection(part,view,model),'#dce7dc');
  } else if(model.cabinet) {
    const visible=model.parts.filter(p=>p.name!=='Plywood back');
    if(top) piece(0,0,w,d,'#dce7dc');
    else for(const p of visible) {
      const position=side?p.y:p.x;
      if(!side && p.group==='cubbyFret') {
        const edge=cubbyFretProfile(p).map(([along,rise])=>[p.x+along,h-p.z-rise]);
        polygon([[p.x,h-p.z-p.h],...edge,[p.x+p.w,h-p.z-p.h]],'#ccd9cc');
      } else piece(position,h-p.z-p.h,side?p.d:p.w,p.h);
      if(p.group==='legs' && shapedLegs[model.legs]) drawLegFacets(position,p.w);
    }
  } else if (top) {
    polygon(footprint(model.parts.find(part=>part.group==='top'),model),'#f9fbf7');
    piece(inset,inset,w-2*inset,d-2*inset,'none',true);
    for (const part of model.parts.filter(p=>p.hutch || ['accessory','rearShelf'].includes(p.group))) piece(part.x,part.y,part.w,part.d,'none',true);
    for (const px of [inset,w-inset-l]) for (const py of [inset,d-inset-l])
      piece(px,py,l,l,'none',true);
  } else {
    for (const [index,px] of [inset,width-inset-l].entries()) {
      const foot = index===0?px+l-model.toe:px;
      if (model.sculpted) {
        const edge = index===0?px:px+l, inner = index===0?px+l:px;
        const curve = legCurve(model.curveHeight).map(([z,setback])=>[edge+(index===0?setback:-setback),h-z]);
        polygon([[edge,t+model.lift],...curve,[inner,h],[inner,t+model.lift]],'#dce7dc');
      } else if (model.taperStart) polygon([[px,t+model.lift],[px+l,t+model.lift],[px+l,h-model.taperStart],
        [foot+model.toe,h],[foot,h],[px,h-model.taperStart]],'#dce7dc');
      else {
        piece(px,t+model.lift,l,model.legHeight);
        if(shapedLegs[model.legs]) drawLegFacets(px,l);
      }
      if (model.lift) piece(px,t,l,model.lift);
    }
    const near = model.parts.filter(part => {
      const group = part.group;
      if (group===(side?'apronY':'apronX') || group===(side?'railY':'railX')) return part.index===1;
      if (group===(side?'trimY':'trimX')) return side?part.x>model.w/2:part.y>model.d/2;
      if (group==='slats') return side && part.x>model.w/2;
      return (part.hutch && (side || part.name!=='Plywood back')) || group==='shelf' || group==='accessory' || group==='rearShelf';
    });
    for (const part of near) {
      const decorated = ['trimX','trimY','slats'].includes(part.group);
      const curve = side && part.hutch ? null : lowerEdgeProfile(part,model);
      const start = side?part.y:part.x;
      if (curve) polygon([[start,h-part.z-part.h],[start+curve[curve.length-1][0],h-part.z-part.h],
        ...curve.slice().reverse().map(([offset,rise])=>[start+offset,h-part.z-rise])],'#dce7dc');
      else piece(start,h-part.z-part.h,side?part.d:part.w,part.h,decorated?'#bad0bc':undefined);
    }
    piece(0,0,width,t,'#c8dac9');
  }
  const right = x + width*scale, bottom = y + height*scale;
  const horizontal = bottom+10, vertical = right+9;
  line(x,bottom+2,x,horizontal+3);
  line(right,bottom+2,right,horizontal+3);
  line(x,horizontal,right,horizontal);
  label((x+right)/2,horizontal+11,`${inchFraction(width)} in`);
  line(right+2,y,vertical+3,y);
  line(right+2,bottom,vertical+3,bottom);
  line(vertical,y,vertical,bottom);
  label(vertical+3,(y+bottom)/2+3,`${inchFraction(height)} in`,false);
  return items;
}

function svgDrawing(items, view) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 200 158');
  svg.setAttribute('role','img');
  svg.setAttribute('aria-label',`${view} view with dimensions in inches`);
  for (const item of items) {
    const {type,x,y,w,h,x2,y2,fill,dash,text,center} = item;
    const node = document.createElementNS(svg.namespaceURI, type === 'label' ? 'text' : type);
    const attrs = type === 'polygon'
      ? {points:item.points.map(point=>point.join(',')).join(' '),fill,stroke:'#435b4c','stroke-width':.8}
      : type === 'rect'
      ? {x,y,width:w,height:h,fill,stroke:'#435b4c','stroke-width':.8}
      : type === 'line'
        ? {x1:x,y1:y,x2,y2,stroke:'#657a68','stroke-width':.7}
        : {x,y,fill:'#304739','font-size':8,'text-anchor':center?'middle':'start'};
    if (dash) attrs['stroke-dasharray'] = '2 2';
    for (const [key,value] of Object.entries(attrs)) node.setAttribute(key,value);
    if (type === 'label') node.textContent = text;
    svg.append(node);
  }
  return svg;
}

function blueprintSupplies(model) {
  const items=[];
  const hasGroup=group=>model.parts.some(part=>part.group===group);
  if (model.chair) {
    return [
      model.outdoor?'Rot-resistant wood such as white oak or cedar for the legs, rails, seat slats, back and arms.':'Straight-grained hardwood for the legs, rails and back, plus hardwood stock for the seat panel.',
      'Hardwood loose tenons or stock for integral tenons, plus a matching mortising bit or chisel.',
      model.outdoor?'Exterior-rated screws for the slats, armrests and back, plus waterproof wood glue and exterior finish.':'Seat and back fasteners suited to the chosen material, plus wood glue and finish.',
      'Sandpaper and scrap template stock for shaping the seat or back.'
    ];
  }
  if (model.cabinet) {
    items.push(
      '3/4 in cabinet-grade plywood for the sides, dividers, shelves and any curved valances.',
      '1/4 in plywood for the cabinet back.',
      'Cabinet screws or dowels for assembling the panels, plus rated wall anti-tip hardware.'
    );
    if (model.legs!=='none') items.push('Hardwood for four feet and their mounting blocks, plus four sets of load-rated furniture-leg hardware.');
  } else {
    const {qty,dimensions:[length,width]}=model.cuts.find(cut=>cut.name==='Leg');
    items.push(
      `Hardwood for ${qty} leg blanks, each ${inchFraction(length)} in long by ${inchFraction(width)} in square at finished size. Allow extra stock for milling.`,
      `${inchFraction(model.t)} in finished-thickness glued-up hardwood or furniture-grade plywood for the top.`,
      `${inchFraction(model.board)} in finished-thickness stock for the aprons and any rails or slats in the cut list.`
    );
    if (model.shelf) items.push(`${inchFraction(model.board)} in plywood for the lower shelf.`);
    if (hasGroup('trimX') || hasGroup('trimY')) items.push('1/4 in hardwood stock for the apron trim.');
    if (model.tenons) {
      items.push('Hardwood for eight loose tenons, or eight matching ready-made tenons, plus a straight router bit sized to the mortises.');
    }
    if (!model.tenons || hasGroup('railX') || hasGroup('railY')) items.push('Pocket-hole screws matched to the jig and stock thickness.');
    if (model.base==='slatted') items.push('Dowels sized to the side slats, one for each end of each slat.');
    items.push(model.lift
      ? 'Stock for four reveal spacers, slotted tabletop brackets, and matching spacer and tabletop screws.'
      : 'Tabletop fasteners with matching screws. Use movement-compatible fasteners for a solid-wood top.');
    if (hasGroup('rearShelf') || model.parts.some(part=>part.hutch)) {
      items.push('3/4 in cabinet plywood for the hutch and 1/4 in plywood for its back. Include cabinet screws or dowels and movement-compatible mounting fasteners.');
      if (model.parts.some(part=>part.hutch)) items.push('Rated wall anti-tip hardware for the desk and hutch assembly.');
    }
    const drawers=model.parts.filter(part=>part.group==='accessory' && part.name.endsWith(' drawer face')).length;
    if (drawers) items.push(`3/4 in stock for drawer faces and supports, 1/2 in stock for drawer boxes, and 1/4 in plywood for bottoms. Include ${drawers} pair${drawers===1?'':'s'} of side-mount slides, ${drawers} drawer pull${drawers===1?'':'s'}, and matching mounting screws.`);
    if (model.parts.some(part=>part.group==='accessory' && part.name==='Keyboard tray')) {
      items.push('3/4 in stock for the keyboard tray and cleats, one pair of compatible keyboard-tray slides, and matching mounting screws.');
    }
  }
  if (model.pebble || model.desktopCurve || hasGroup('cubbyFret')) items.push('MDF or plywood scrap for full-size curve templates.');
  items.push('Wood glue, sandpaper, and your chosen finish.');
  return items;
}

function blueprintPdf(model) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit:'pt', format:'letter', compress:true });
  const left = 40, right = 572;
  doc.setProperties({ title: `${model.name} woodworking plan`, creator:'Tablecraft Studio' });
  function type(size, bold = false) {
    doc.setFont('helvetica',bold?'bold':'normal');
    doc.setFontSize(size);
    doc.setTextColor('#304337');
  }
  function header(subtitle) {
    type(10,true);
    doc.text('TABLECRAFT STUDIO / ' + subtitle,left,45);
    type(29);
    doc.text(model.name,left,82);
    type(11);
    doc.text(`${inchFraction(model.w)} W x ${inchFraction(model.d)} D x ${inchFraction(model.h)} H in  |  ${finishes[model.finish]} finish`,left,104);
    doc.setDrawColor('#c8d2c6');
    doc.line(left,117,right,117);
  }
  header('DIMENSIONS & CUT LIST');
  ['Front','Side','Top'].forEach((view,index) => {
    const scale = .88, ox = left+index*178, oy = 129;
    doc.setFillColor('#eef2ec');
    doc.roundedRect(ox,oy,174,141,5,5,'F');
    for (const item of drawing(model,view)) {
      const x = ox+item.x*scale, y = oy+item.y*scale;
      doc.setDrawColor('#435b4c');
      doc.setLineWidth(.6);
      doc.setLineDashPattern(item.dash?[1.6,1.6]:[],0);
      if (item.type === 'polygon') {
        const [[startX,startY],...rest] = item.points;
        let px=startX, py=startY;
        const lines = rest.map(([nx,ny])=>{
          const delta=[(nx-px)*scale,(ny-py)*scale];
          px=nx; py=ny;
          return delta;
        });
        doc.setFillColor(item.fill);
        doc.lines(lines,ox+startX*scale,oy+startY*scale,[1,1],'FD',true);
      } else if (item.type === 'rect') {
        if (item.fill !== 'none') doc.setFillColor(item.fill);
        doc.rect(x,y,item.w*scale,item.h*scale,item.fill==='none'?'S':'FD');
      } else if (item.type === 'line') doc.line(x,y,ox+item.x2*scale,oy+item.y2*scale);
      else {
        type(7.5,!item.center);
        doc.text(item.text,x,y,{align:item.center?'center':'left'});
      }
    }
  });
  doc.setLineDashPattern([],0);
  type(10);
  doc.text('Dashed lines show hidden parts. Measurements are rounded to the nearest 1/32 in.',left,290);
  type(17,true);
  doc.text('Cut list',left,327);
  type(10,true);
  doc.text('PART',left,353);
  doc.text('QTY',260,353);
  doc.text('FINISHED DIMENSIONS (IN)',324,353);
  let y = 374;
  for (const cut of model.cuts) {
    if(y>700){doc.addPage();header('CUT LIST CONTINUED');y=146;}
    doc.setDrawColor('#c8d2c6');
    doc.line(left,y-13,right,y-13);
    type(11);
    doc.text(cut.name,left,y);
    doc.text(String(cut.qty),260,y);
    doc.text(cut.dimensions.map(inchFraction).join(' x '),324,y);
    type(8);
    const noteLines=cut.note?doc.splitTextToSize(cut.note.replace('×','x'),119):[];
    if (noteLines.length) doc.text(noteLines,453,y);
    y+=Math.max(23,noteLines.length*10+10);
  }
  type(10);
  doc.text(doc.splitTextToSize('Orient apron and rail dimensions as length x height x thickness. Dimensions are finished sizes. For parts that fit between other pieces, verify the fit against the assembled frame before cutting. The tabletop is listed as width x depth x thickness.',532),left,y+10);
  doc.addPage();
  header('SUPPLY LIST');
  y=146;
  for (const supply of blueprintSupplies(model)) {
    type(11);
    const lines=doc.splitTextToSize(supply,500);
    doc.text('-',left,y);
    doc.text(lines,left+14,y);
    y+=lines.length*13+9;
  }
  type(10);
  doc.text(doc.splitTextToSize('Use the cut list for finished part sizes and quantities. Allow extra stock for milling, saw cuts and defects.',532),left,y+6);
  doc.addPage();
  header('ASSEMBLY');
  y=146;
  for (const [index,step] of model.steps.entries()) {
    type(11);
    const lines = doc.splitTextToSize(step,500);
    if (y+lines.length*13>724) {
      doc.addPage();
      header('ASSEMBLY CONTINUED');
      y=146;
    }
    type(11,true);
    doc.text(String(index+1).padStart(2,'0'),left,y);
    type(11);
    doc.text(lines,left+28,y);
    y += lines.length*13+17;
  }
  const pages = doc.getNumberOfPages();
  for (let page=1;page<=pages;page++) {
    doc.setPage(page);
    type(9);
    doc.text(`${page} / ${pages}`,right,752,{align:'right'});
  }
  return doc.output('arraybuffer');
}
