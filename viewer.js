'use strict';

const woodColors = {
  oak:[182,123,64], walnut:[111,70,47], maple:[212,167,109],
  cherry:[168,90,60], ash:[206,190,148]
};

function tableMesh(model) {
  const faces = [];
  const ring = (points,z) => points.map(([x,y])=>[x-model.w/2,y-model.d/2,z-model.h/2]);
  let tone=1;
  function face(points,grain,seed) {
    const [a,b,c] = points.length===8 ? [points[0],points[2],points[4]] : points;
    const [ux,uy,uz] = b.map((v,i)=>v-a[i]);
    const [vx,vy,vz] = c.map((v,i)=>v-a[i]);
    const normal = [uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx];
    const magnitude = Math.hypot(...normal);
    faces.push({points,normal:normal.map(value=>value/magnitude),grain,seed,tone});
  }
  for (const [index,part] of model.parts.entries()) {
    const {x,y,w,d,z,h,group} = part;
    tone = part.name==='Plywood back' ? .58 : group==='cubbyFret' ? 1.22 : 1;
    if (model.chair) {
      const grain=part.h>Math.max(part.w,part.d)?2:part.w>=part.d?0:1;
      for(const polygon of chairPartMesh(part)) {
        face(polygon.map(([x,y,z])=>[x-model.w/2,y-model.d/2,z-model.h/2]),grain,index*.73);
      }
      continue;
    }
    const outline = footprint(part,model);
    const vertical = group==='legs' || group==='slats' || (group.startsWith('trim') && model.apron==='ribbed');
    const grain = vertical?2:w>=d?0:1;
    const seed = (index*1.73)%11;
    const curve = lowerEdgeProfile(part,model);
    if (curve) {
      const side = group==='apronY';
      const point = (along,across,height) => !side
        ? [x+along-model.w/2,y+across-model.d/2,height-model.h/2]
        : [x+across-model.w/2,y+along-model.d/2,height-model.h/2];
      const thickness = side?w:d;
      for (let segment=1;segment<curve.length;segment++) {
        const [start,low] = curve[segment-1], [end,high] = curve[segment];
        const lower = [[start,0,low],[end,0,high],[end,thickness,high],[start,thickness,low]];
        const upper = lower.map(([along,across])=>[along,across,h]);
        function panel(vertices) {
          const corners=vertices.map(([along,across,height])=>point(along,across,z+height));
          face(side?corners.reverse():corners,grain,seed);
        }
        panel([...lower].reverse());
        panel(upper);
        for (const edge of [0,2,...(segment===1?[3]:[]),...(segment===curve.length-1?[1]:[])]) {
          const next=(edge+1)%4;
          panel([lower[edge],lower[next],upper[next],upper[edge]]);
        }
      }
      continue;
    }
    const bottom = ring(outline,z), top = ring(outline,z+h);
    const sections = [bottom,top];
    if (group==='legs' && shapedLegs[model.legs]) {
      sections.splice(0,2,...legSections(part,model).map(([height,points])=>ring(points,z+height)));
    } else if (group==='legs' && model.sculpted) {
      const sculptedRings = legCurve(model.curveHeight).reverse().map(([height,setback])=>{
        const left = x<model.w/2?x+setback:x;
        const right = x<model.w/2?x+w:x+w-setback;
        const rear = y<model.d/2?y+setback:y;
        const front = y<model.d/2?y+d:y+d-setback;
        return ring([[left,rear],[right,rear],[right,front],[left,front]],height);
      });
      sections.splice(0,1,...sculptedRings);
    } else if (group==='legs' && model.taperStart) {
      const fx = x<model.w/2?x+w-model.toe:x;
      const fy = y<model.d/2?y+d-model.toe:y;
      const toe = model.toe;
      const foot = [[fx,fy],[fx+toe,fy],[fx+toe,fy+toe],[fx,fy+toe]];
      sections.splice(0,1,ring(foot,0),ring(outline,model.taperStart));
    }
    if (group==='top' && model.desktopCurve) {
      // Span between matching stations so triangles stay inside the concave outline.
      const {front,rear}=desktopEdges(model.desktopCurve,w,d);
      for(let i=1;i<front.length;i++) {
        const strip=[rear[i-1],rear[i],front[i],front[i-1]];
        face(ring([...strip].reverse(),z),grain,seed);
        face(ring(strip,z+h),grain,seed);
      }
    } else {
      face([...sections[0]].reverse(),grain,seed);
      face(sections.at(-1),grain,seed);
    }
    for (let j=1;j<sections.length;j++) {
      const lower=sections[j-1], upper=sections[j];
      for (const [i,point] of lower.entries()) {
        const next=(i+1)%lower.length;
        face([point,lower[next],upper[next],upper[i]],grain,seed);
      }
    }
  }
  return faces;
}

function woodRenderer(layer) {
  const gl = layer.getContext('webgl',{alpha:true,antialias:true,depth:true});
  if (!gl) return null;
  const shader = (type,source) => {
    const result=gl.createShader(type);
    gl.shaderSource(result,source);
    gl.compileShader(result);
    if (!gl.getShaderParameter(result,gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(result));
    return result;
  };
  const vertex=shader(gl.VERTEX_SHADER,`
    attribute vec3 position;
    attribute vec3 normal;
    attribute vec2 grain;
    attribute float tone;
    uniform vec3 right, up, toward;
    uniform vec2 scale;
    uniform float depth;
    varying mediump vec3 surface;
    varying mediump vec2 fiber;
    varying mediump float lighting;
    void main() {
      surface = position;
      fiber = grain;
      lighting = tone * (0.72 + 0.45 * max(0.0, dot(normal, vec3(-0.44, -0.36, 0.82))));
      gl_Position = vec4(dot(position,right)*scale.x, dot(position,up)*scale.y,
                         -dot(position,toward)*depth, 1.0);
    }
  `);
  const fragment=shader(gl.FRAGMENT_SHADER,`
    precision mediump float;
    uniform vec3 finish;
    varying vec3 surface;
    varying vec2 fiber;
    varying float lighting;
    void main() {
      vec3 p = surface;
      if (fiber.x > 1.5) p = surface.zxy;
      else if (fiber.x > 0.5) p = surface.yxz;
      float along = p.x;
      float across = p.y + p.z * 0.72 + fiber.y;
      float bend = 0.18 * sin(along * 0.38 + across * 0.66)
                 + 0.09 * sin(along * 1.8 + across * 2.2);
      float rings = sin((across + bend) * 17.0 + sin(across * 3.2));
      float fine = sin((across + bend * 0.65) * 51.0);
      float band = sin(across * 3.5 + sin(along * 0.28));
      float tone = 0.98 + 0.045 * band + 0.07 * rings + 0.025 * fine;
      gl_FragColor = vec4(finish * tone * lighting, 1.0);
    }
  `);
  const program=gl.createProgram();
  gl.attachShader(program,vertex);
  gl.attachShader(program,fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const buffer=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  for (const [name,size,offset] of [['position',3,0],['normal',3,3],['grain',2,6],['tone',1,8]]) {
    const index=gl.getAttribLocation(program,name);
    gl.enableVertexAttribArray(index);
    gl.vertexAttribPointer(index,size,gl.FLOAT,false,36,offset*4);
  }
  const uniforms=Object.fromEntries(['right','up','toward','scale','depth','finish'].map(name=>[name,gl.getUniformLocation(program,name)]));
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);
  gl.cullFace(gl.BACK);
  gl.frontFace(gl.CW);
  gl.clearColor(0,0,0,0);
  let vertexCount=0;
  return {
    setMesh(faces) {
      const data=[];
      for (const {points,normal,grain,seed,tone} of faces) {
        for (let i=1;i<points.length-1;i++) {
          for (const point of [points[0],points[i],points[i+1]]) data.push(...point,...normal,grain,seed,tone);
        }
      }
      gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);
      vertexCount=data.length/9;
    },
    draw(camera,color) {
      if (gl.isContextLost()) return false;
      gl.viewport(0,0,layer.width,layer.height);
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      const {right,up,toward,scale,diameter}=camera;
      gl.uniform3fv(uniforms.right,right);
      gl.uniform3fv(uniforms.up,up);
      gl.uniform3fv(uniforms.toward,toward);
      gl.uniform2f(uniforms.scale,2*scale/1000,2*scale/700);
      gl.uniform1f(uniforms.depth,1.8/diameter);
      gl.uniform3fv(uniforms.finish,color.map(value=>value/255));
      gl.drawArrays(gl.TRIANGLES,0,vertexCount);
      return true;
    }
  };
}

function createViewer(canvas,resetButton) {
  const ctx=canvas.getContext('2d');
  const layer=document.createElement('canvas');
  layer.width=canvas.width;
  layer.height=canvas.height;
  const defaultYaw=.91, defaultTilt=.48, limit=1.47;
  const dot=(a,b)=>a.reduce((sum,v,i)=>sum+v*b[i],0);
  let yaw=defaultYaw, tilt=defaultTilt;
  let model, faces, renderer, drag, frame=0;

  function setupRenderer() {
    try { renderer=woodRenderer(layer); }
    catch { renderer=null; }
    if (renderer && faces) renderer.setMesh(faces);
  }
  layer.addEventListener('webglcontextlost',event=>{
    event.preventDefault();
    schedule();
  });
  layer.addEventListener('webglcontextrestored',()=>{
    setupRenderer();
    schedule();
  });
  setupRenderer();

  function background(project,scale) {
    const wall=ctx.createLinearGradient(0,0,880,540);
    wall.addColorStop(0,'#e9deca');
    wall.addColorStop(.56,'#d7c9b0');
    wall.addColorStop(1,'#b6a68e');
    ctx.fillStyle=wall;
    ctx.fillRect(0,0,1000,700);
    const floor=ctx.createLinearGradient(0,420,0,700);
    floor.addColorStop(0,'#cbbda6');
    floor.addColorStop(1,'#e5d6bc');
    ctx.fillStyle=floor;
    ctx.fillRect(0,420,1000,280);
    if (tilt<=0) return;
    const [x,y]=project([0,0,-model.h/2]);
    ctx.save();
    ctx.translate(x+20,y+12);
    ctx.scale((model.w+model.d)*scale*.36,(model.w+model.d)*scale*(.055+Math.sin(tilt)*.13));
    ctx.globalAlpha=Math.min(1,tilt*3);
    const shadow=ctx.createRadialGradient(0,0,0,0,0,1);
    shadow.addColorStop(0,'#3e2c2466');
    shadow.addColorStop(1,'#3e2c2400');
    ctx.fillStyle=shadow;
    ctx.fillRect(-1,-1,2,2);
    ctx.restore();
  }

  function fallback(project,toward,color) {
    // Keep drag usable in WebViews where hardware rendering is unavailable.
    const visible=faces.filter(face=>dot(face.normal,toward)>0);
    const depth=face=>face.points.reduce((sum,point)=>sum+dot(point,toward),0)/face.points.length;
    visible.sort((a,b)=>depth(a)-depth(b));
    for (const face of visible) {
      const shade=.72+.45*Math.max(0,dot(face.normal,[-.44,-.36,.82]));
      ctx.fillStyle=`rgb(${color.map(channel=>Math.round(channel*shade*face.tone)).join(',')})`;
      ctx.strokeStyle='#47311f40';
      ctx.lineWidth=.6;
      ctx.beginPath();
      face.points.forEach((point,index)=>index?ctx.lineTo(...project(point)):ctx.moveTo(...project(point)));
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  }

  function draw() {
    if (!model) return;
    const cy=Math.cos(yaw), sy=Math.sin(yaw), ct=Math.cos(tilt), st=Math.sin(tilt);
    const right=[sy,-cy,0], up=[-cy*st,-sy*st,ct], toward=[cy*ct,sy*ct,st];
    const extra=Math.max(0,...model.parts.map(p=>p.z+p.h-model.h));
    const diameter=Math.hypot(model.w,model.d,model.h+2*extra);
    const scale=570/diameter;
    const project=point=>[500+scale*dot(point,right),350-scale*dot(point,up)];
    const color=woodColors[model.finish];
    ctx.setTransform(canvas.width/1000,0,0,canvas.height/700,0,0);
    background(project,scale);
    if (renderer && renderer.draw({right,up,toward,diameter,scale},color)) ctx.drawImage(layer,0,0,1000,700);
    else fallback(project,toward,color);
  }
  function schedule() {
    if (!frame) frame=requestAnimationFrame(()=>{
      frame=0;
      draw();
    });
  }
  function orbit(dx,dy) {
    yaw=(yaw+dx)%(2*Math.PI);
    tilt=Math.max(-limit,Math.min(limit,tilt+dy));
    schedule();
  }
  function reset() {
    yaw=model?.cabinet?Math.PI/2-.16:defaultYaw;
    tilt=model?.cabinet ? .12 : defaultTilt;
    schedule();
  }

  canvas.addEventListener('pointerdown',event=>{
    if (drag || event.button!==0) return;
    drag={id:event.pointerId,x:event.clientX,y:event.clientY};
    canvas.setPointerCapture(event.pointerId);
    canvas.classList.add('dragging');
  });
  canvas.addEventListener('pointermove',event=>{
    if (!drag || drag.id!==event.pointerId) return;
    const sensitivity=2*Math.PI/canvas.clientWidth;
    orbit((event.clientX-drag.x)*sensitivity,(event.clientY-drag.y)*sensitivity);
    drag.x=event.clientX;
    drag.y=event.clientY;
  });
  canvas.addEventListener('lostpointercapture',event=>{
    if (drag && drag.id===event.pointerId) {
      drag=null;
      canvas.classList.remove('dragging');
    }
  });
  canvas.addEventListener('keydown',event=>{
    const moves={ArrowLeft:[-.14,0],ArrowRight:[.14,0],ArrowUp:[0,.14],ArrowDown:[0,-.14]};
    if (moves[event.key]) orbit(...moves[event.key]);
    else if (event.key==='Home') reset();
    else return;
    event.preventDefault();
  });
  resetButton.addEventListener('click',reset);

  return {
    setModel(next) {
      const categoryChanged=Boolean(model?.cabinet)!==Boolean(next.cabinet);
      model=next;
      if (categoryChanged) reset();
      faces=tableMesh(model);
      if (renderer) renderer.setMesh(faces);
      draw();
    },
    draw
  };
}
