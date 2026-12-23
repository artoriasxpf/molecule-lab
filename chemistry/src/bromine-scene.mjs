import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {paintCoast} from './coast.mjs';
const V=(...p)=>new T.Vector3(...p),Y=V(0,1,0),tau=2*Math.PI;
export function createPlant(host,pins,select){
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-10,10,5,-5,.1,160);
 const render=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:false});
 render.setPixelRatio(Math.min(2,devicePixelRatio));host.append(render.domElement);
 const controls=new OrbitControls(cam,render.domElement);
 controls.enableDamping=true;controls.dampingFactor=.13;controls.minZoom=.68;controls.maxZoom=6;controls.minPolarAngle=.35;controls.maxPolarAngle=1.53;
 const sun=new T.DirectionalLight(0xfff6de,2.2);sun.position.set(-5,9,6);
 const edge=new T.DirectionalLight(0xb5dfff,1.9);edge.position.set(4,5,-7);
 scene.add(new T.HemisphereLight(0xfffaff,0xa0c4e6,1.72),sun,edge);
 const cache=new Map();
 function mat(c,shine=36){
  if(c.isMaterial)return c;const key=c+':'+shine;
  if(!cache.has(key))cache.set(key,new T.MeshPhongMaterial({color:c,shininess:shine,specular:0x444e58}));return cache.get(key);
 }
 const ink=0x243f57,steel=0x7392a8,snow=0xf1f9ff,yellow=0xfab629,rim=0xadc7d4,blue=0x1260a7;
 const pos=[-7.22,-4.53,-1.9,.67,3.2,5.64,7.93],height=[1.78,2.95,3.94,3.56,2.68,2.66,1.87];
 const colors=[0x019add,0xf48818,0x18bdb4,0x8555db,0xf16e21,0x0f9cdb,0xb32924];
 const glass=new T.MeshPhongMaterial({color:0xa9eaff,transparent:true,opacity:.15,depthWrite:false,shininess:95,specular:0xffffff});
 const gloss=new T.MeshBasicMaterial({color:0xffffff,transparent:true,depthWrite:false,opacity:.48});
 const groups=[],shells=[],particles=[],fan=[],anchors=[],rings=[],streams=[],liquids=[];
 function obj(g,geo,m,x=0,y=0,z=0){const a=new T.Mesh(geo,mat(m));a.position.set(x,y,z);g.add(a);return a;}
 function cyl(g,x,y,z,r,h,m,rt=r){return obj(g,new T.CylinderGeometry(rt,r,h,48),m,x,y,z);}
 function cube(g,x,y,z,w,h,d,m){return obj(g,new T.BoxGeometry(w,h,d),m,x,y,z);}
 function ring(g,x,y,z,r,s,m){const o=obj(g,new T.TorusGeometry(r,s,8,48),m,x,y,z);o.rotation.x=Math.PI/2;return o;}
 function dome(g,x,y,z,r,h,m){let a=obj(g,new T.SphereGeometry(r,36,16),m,x,y,z);a.scale.y=h/r;return a;}
 function rod(g,a,b,r,m){const v=V(...a),end=V(...b),d=end.clone().sub(v),o=cyl(g,0,0,0,r,d.length(),m);o.quaternion.setFromUnitVectors(Y,d.normalize());o.position.copy(v.lerp(end,.5));return o;}
 function route(g,points,r,m,idx=-1,tint=0xfffeca){
  const pts=points.map(a=>V(...a)),curve=new T.CurvePath();let from=pts[0];
  for(let i=1;i<pts.length-1;i++){
    const a=pts[i-1],b=pts[i],c=pts[i+1],rad=Math.min(.2,a.distanceTo(b)*.37,b.distanceTo(c)*.37);
    const enter=b.clone().lerp(a,rad/b.distanceTo(a)),exit=b.clone().lerp(c,rad/b.distanceTo(c));
    curve.add(new T.LineCurve3(from,enter));curve.add(new T.QuadraticBezierCurve3(enter,b,exit));from=exit;
  }
  curve.add(new T.LineCurve3(from,pts.at(-1)));
  const pipe=obj(g,new T.TubeGeometry(curve,Math.max(24,pts.length*12),r,12,false),m);
  if(idx>=0){const dot=new T.InstancedMesh(new T.SphereGeometry(r*1.19,10,8),new T.MeshBasicMaterial({color:tint}),Math.max(3,Math.floor(curve.getLength()*1.6)));g.add(dot);dot.frustumCulled=false;streams.push({idx,curve,dot});}
  return pipe;
 }
 function shadow(g,x,z,w,d){
   const c=document.createElement('canvas');c.width=c.height=128;const ctx=c.getContext('2d'),grad=ctx.createRadialGradient(64,64,0,64,64,64);
   grad.addColorStop(0,'rgba(8,39,75,.55)');grad.addColorStop(.48,'rgba(8,39,75,.28)');grad.addColorStop(1,'rgba(8,39,75,0)');ctx.fillStyle=grad;ctx.fillRect(0,0,128,128);
   const o=obj(g,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false}),x,.007,z);o.rotation.x=-Math.PI/2;return o;
 }
 // Layered quay, flotation supports, bumper guards and deck joints.
 const base=new T.Group();scene.add(base);shadow(base,.18,.2,26,9).position.y=-.79;
 for(const x of [-8.1,-5.4,-2.7,0,2.7,5.4,8.1])for(const z of [-1.55,1.55]){
  cyl(base,x,-.53,z,.245,.69,ink);cyl(base,x,-.69,z,.253,.09,yellow);cyl(base,x,-.81,z,.33,.11,steel);
 }
 cube(base,0,-.365,0,17.9,.34,4.05,ink);cube(base,0,-.208,0,18.05,.098,4.12,0x118eb4);
 cube(base,0,-.092,0,18.2,.18,4.24,0xb5cfdf);cube(base,0,-.022,0,18.2,.042,4.24,0xdee8eb);
 for(let i=0;i<36;i++)cube(base,-8.75+i*.5,-.34,2.032,.27,.118,.035,i%4?steel:yellow);
 for(let i=-8;i<=8;i++){cube(base,i,.002,0,.012,.006,4.14,rim);if(i%2===0){cube(base,i,-.31,2.09,.17,.45,.17,ink);cube(base,i,-.08,2.09,.17,.05,.17,yellow);}}
 for(let i=0;i<40;i++)cube(base,-8.78+.45*i,.012,1.79,.28,.017,.047,0xf1a91a);
 for(let j=0;j<2;j++)rod(base,[-8.86,.3+j*.23,-1.93],[8.86,.3+j*.23,-1.93],.021,j?yellow:steel);
 for(let i=0;i<23;i++)rod(base,[-8.8+i*.8,0,-1.93],[-8.8+i*.8,.53,-1.93],.021,steel);
 // Each process uses its own equipment silhouette.
 function gauge(g,x,y,z){
  const dial=cyl(g,x,y,z,.145,.085,ink);dial.rotation.x=Math.PI/2;
  cyl(g,x,y,z+.05,.116,.03,snow).rotation.x=Math.PI/2;
  rod(g,[x,y,z+.07],[x+.053,y+.065,z+.07],.012,0xe54c29);
 }
 function valve(g,x,y,z){
  rod(g,[x,y,z-.14],[x,y,z],.038,ink);ring(g,x,y,z,.125,.025,0xf44835).rotation.x=0;
  for(const k of [-1,1])rod(g,[x-.09,y-.09*k,z],[x+.09,y+.09*k,z],.013,0xd22d20);
 }
 function deck(g,y,r){
  ring(g,0,y,0,r,.057,ink);ring(g,0,y+.3,0,r,.018,yellow);ring(g,0,y+.16,0,r,.012,yellow);
  for(let k=0;k<12;k++){let a=k*tau/12;rod(g,[r*Math.cos(a),y,r*Math.sin(a)],[r*Math.cos(a),y+.31,r*Math.sin(a)],.015,steel);}
 }
 function ladd(g,x,z,h){
  for(let a of [-.12,.12])rod(g,[x+a,.13,z],[x+a,h+.2,z],.022,ink);
  for(let y=.24;y<h+.17;y+=.19)rod(g,[x-.12,y,z],[x+.12,y,z],.018,yellow);
 }
 function column(g,i,r,h,col){
   const bottom=.38,top=h-.39;
   for(let k of [-1,1])for(let z of [-1,1]){cyl(g,k*r*.62,.265,z*r*.62,.067,.43,ink);cyl(g,k*r*.62,.11,z*r*.62,.11,.08,steel);}
   dome(g,0,bottom,0,r,.21,steel);dome(g,0,top,0,r,.25,snow);
   cyl(g,0,top+.22,0,r*.31,.16,ink);cyl(g,0,top+.305,0,r*.36,.053,col);
   const shell=cyl(g,0,(bottom+top)/2,0,r,top-bottom,glass);shells.push(shell);
   const liner=obj(g,new T.CylinderGeometry(r*.986,r*.986,top-bottom,48,1,true,1.2,3.53),mat(snow).clone(),0,(bottom+top)/2);liner.material.side=T.DoubleSide;shells.push(liner);
   const start=bottom+.01,max=(top-bottom)*([2,3].includes(i)?.52:.78);
   const body=liquid(g,r*.951,start,max,i===1||i===4?0xe87716:i===3?0xb7bff9:0xf8a43f,i);
   for(const y of [bottom+.04,top-.045]){
    cyl(g,0,y,0,r+.025,.15,col);ring(g,0,y-.091,0,r+.023,.02,ink);ring(g,0,y+.085,0,r+.013,.017,snow);
    for(let k=0;k<14;k++){const a=k*tau/14;dome(g,(r+.04)*Math.cos(a),y,(r+.04)*Math.sin(a),.025,.025,rim);}
   }
   if(i===2||i===3){
    for(let k=1;k<=4;k++){let y=bottom+(top-bottom)*k/5;ring(g,0,y,0,r+.007,.026,steel);cyl(g,0,y,0,r*.91,.025,steel);}
    deck(g,top-.28,r+.17);ladd(g,-r-.075,.22,top-.25);
    route(g,[[0,h-.08,0],[.71,h-.08,0],[.71,.46,0],[.42,.46,0]],.054,col);
   }else{
    ring(g,0,top-.3,0,r,.038,rim);
    rod(g,[0,bottom,0],[0,h,0],.045,steel);
    cyl(g,0,h-.055,0,.16,.26,ink);cyl(g,0,h+.078,0,.18,.045,col);
    const f=new T.Group();g.add(f);f.position.y=.67;fan.push({f,i});
    for(let j=0;j<3;j++){let blade=cube(f,0,0,0,r*1.56,.04,.12,snow);blade.rotation.y=j*Math.PI/3;}
    gauge(g,-r*.53,top-.35,r*.91);
    route(g,[[-r*.84,top-.1,0],[-r-.21,top-.1,0],[-r-.21,.4,0],[-r*.72,.4,0]],.052,col);
   }
   for(let k=0;k<8;k++)cube(g,.28,bottom+.22+k*.12,r*.915,k%3?.075:.14,.021,.03,snow);
   const glint=obj(g,new T.CylinderGeometry(r+.008,r+.008,top-bottom-.32,40,1,true,-.43,.085),gloss,0,(bottom+top)/2);shells.push(glint);
   bubbles(g,i,r*.8,bottom+.14,top-bottom-.24,i===3?0xeee3ff:0xffedb8);
   return body;
 }
 function liquid(g,r,y,h,col,i){
   const m=new T.MeshPhongMaterial({color:col,transparent:true,opacity:.83,depthWrite:false,shininess:63});
   const o=cyl(g,0,y+h/2,0,r,h,m);o.renderOrder=1;
   const top=cyl(g,0,y+h,0,r*.99,.027,mat(col).clone());
   const from=new T.Color(({1:0x88dbf9,3:0xf0ad4e,4:0xbac5f8})[i]??col);
   liquids.push({o,top,y,h,i,from,to:new T.Color(col)});return o;
 }
 function bubbles(g,i,r,y,h,col){
   const im=new T.InstancedMesh(new T.SphereGeometry(.033,8,6),new T.MeshBasicMaterial({color:col}),i===2?70:36);
   im.frustumCulled=false;im.renderOrder=2;g.add(im);particles.push({im,i,r,y,h});
 }
 groups.push(...pos.map((x,i)=>{
   const g=new T.Group();g.userData.step=i;scene.add(g);g.position.set(x,0,i%2===0?.13:-.13);
   const col=colors[i],h=height[i];
   shadow(g,.13,0,2.96,2.67);
   const r=i===0?1.14:.97;
   const glow=ring(g,0,.049,0,r,.046,new T.MeshBasicMaterial({color:col}));rings.push(glow);
   cyl(g,0,.065,0,r*.84,.13,ink);cyl(g,0,.14,0,r*.84,.045,rim);
   if(i===0){
     cyl(g,0,.31,0,.97,.28,blue);cyl(g,0,.74,0,.94,.67,glass);liquid(g,.918,.42,.55,0x07b6e7,i);
     for(let j=0;j<12;j++){let a=tau*j/12;rod(g,[.95*Math.cos(a),.33,.95*Math.sin(a)],[.95*Math.cos(a),1.1,.95*Math.sin(a)],.032,rim);}
     ring(g,0,1.09,0,.95,.06,snow);ring(g,0,.46,0,.96,.033,ink);
     for(let k=0;k<3;k++)ring(g,0,1.01,0,.19+k*.27,.012,0x9af8ff);
     route(g,[[-1.55,-.32,.55],[-1.55,1.57,.55],[-.51,1.57,.55],[-.51,1.29,.55]],.109,blue);
     cyl(g,-.51,1.14,.55,.074,.28,0x36ceff);
     cyl(g,-1.55,.07,.55,.18,.13,ink);cyl(g,-1.55,.86,.55,.14,.095,steel);valve(g,-1.55,.86,.82);
     cube(g,0,1.15,-.44,1.8,.083,.16,ink);cyl(g,0,1.32,-.44,.164,.29,col);
     bubbles(g,0,.77,.45,.55,0xaffaff);
   }else if(i<5)column(g,i,i===2||i===3?.51:.67,h,col);
   else if(i===5){
     cyl(g,0,.28,0,.59,.24,steel);cyl(g,0,1.38,0,.532,1.92,glass);
     for(let y of [.43,2.31]){cyl(g,0,y,0,.565,.18,blue);ring(g,0,y+.09,0,.57,.024,rim);}
     const pts=[];for(let k=0;k<=200;k++){let f=k/200;pts.push(V(.396*Math.cos(f*tau*6),2.2-f*1.64,.396*Math.sin(f*tau*6)));}
     const coil=new T.CatmullRomCurve3(pts);obj(g,new T.TubeGeometry(coil,220,.052,10,false),0x1cbcdc);
     cyl(g,0,1.38,0,.17,1.93,0xbd4a1c);
     dome(g,0,2.4,0,.536,.16,snow);cyl(g,0,2.57,0,.126,.15,ink);
     for(let a of [-1,1]){rod(g,[a*.59,.33,0],[a*.59,2.34,0],.042,steel);cyl(g,a*.59,1.39,0,.057,.097,yellow);}
     route(g,[[.35,.53,.24],[.72,.53,.24],[.72,.28,.24],[.72,.28,-1.2]],.058,blue);
   }else{
     const profile=[[0,.2],[.53,.2],[.57,.25],[.57,1.22],[.53,1.35],[.24,1.55],[.24,1.73]].map(p=>new T.Vector2(...p));
     const bottle=obj(g,new T.LatheGeometry(profile,48),new T.MeshPhongMaterial({color:0xffd4b3,transparent:true,opacity:.22,shininess:85,depthWrite:false,side:T.DoubleSide}));
     liquid(g,.546,.245,.95,0x981704,i);ring(g,0,.24,0,.55,.043,steel);ring(g,0,1.73,0,.25,.035,ink);cyl(g,0,1.79,0,.27,.12,ink);
     const sticker=cube(g,0,.85,.571,.61,.4,.022,snow);
     const c=document.createElement('canvas');c.width=160;c.height=100;const ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,160,100);ctx.fillStyle='#92271d';ctx.font='bold 70px Arial';ctx.fillText('Br₂',25,73);
     sticker.material=new T.MeshBasicMaterial({map:new T.CanvasTexture(c)});
   }
   anchors.push(V(x,h+.27,g.position.z));return g;
 }));
 const pathColors=[0x078de1,0xf6921b,0xf99435,0x8057d9,0xe65c19,0xb6311d];
 for(let i=0;i<6;i++){
   const a=pos[i],b=pos[i+1],z=groups[i].position.z,t=groups[i+1].position.z;
   const y=[.7,1.13,3.51,.78,1.6,.47][i],end=[1.52,.64,3.1,1.54,2.59,1.83][i];
   const X=(a+b)/2;
   const line=i===2?[[a,3.5,z],[a,4.25,z],[b,4.25,t],[b,3.14,t]]:
   i===5?[[a,y,z],[X,y,z],[X,2.12,z],[b,2.12,t],[b,end,t]]:
   [[a+.41,y,z],[X,y,z],[X,end,t],[b-(i===4?0:.38),end,t]];
   route(base,line,.08,pathColors[i],i,i===3?0xf4d1ff:0xfff8d2);
   if(i!==2){let mid=(y+end)/2;cyl(base,X,mid,(z+t)/2,.12,.1,steel);valve(base,X,mid,.225);}
 }
 for(const [i,x] of [[1,-.86],[2,-.64],[3,.59],[4,-.82]]){
   let g=groups[i];cyl(g,x,.38,-.7,.19,.53,colors[i]);dome(g,x,.635,-.7,.188,.1,steel);
   route(g,[[x,.62,-.7],[x,height[i]-.05,-.7],[0,height[i]-.05,-.7],[0,height[i]-.05,0]],.042,steel);
 }
 // Follow the vapour into the condenser and the liquid into the receiver.
 const drops=[];
 for(let j=0;j<5;j++){
   const drop=dome(groups[6],0,0,0,.054,.083,0x96210c);
   drops.push(drop);
 }
 let w,h,span,active=0,near=innerWidth<=720,flight,dirty=true;
 const offset=V(3,9,30),dest=V(),stepMatrix=new T.Matrix4();
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 controls.maxZoom=14;controls.enablePan=false;
 controls.addEventListener('change',()=>dirty=true);
 controls.addEventListener('start',()=>flight=null);
 function aim(instant=false){
  const look=near?V(pos[active],Math.max(1,height[active]*.48)+.28,0):V(0,1.61,0);
  const zoom=near?span/Math.max(4.9,(height[active]+(w<721?3.9:2.58))*w/h):1;
  const to=look.clone().add(offset);
  flight={time:performance.now(),from:cam.position.clone(),old:controls.target.clone(),start:cam.zoom,to,look,zoom};
  if(instant||reduced.matches){cam.position.copy(to);controls.target.copy(look);cam.zoom=zoom;cam.updateProjectionMatrix();flight=null;}
  dirty=true;
 }
 function resize(){
  w=host.clientWidth;h=host.clientHeight;span=Math.max(20.2,8.85*w/h);
  render.setSize(w,h,false);cam.right=span/2;cam.left=-cam.right;cam.top=span*h/(2*w);cam.bottom=-cam.top;
  paintCoast(document.querySelector('#coast'));aim(true);
 }
 new ResizeObserver(resize).observe(host);resize();
 const ray=new T.Raycaster();let down;
 render.domElement.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY];});
 render.domElement.addEventListener('pointerup',e=>{
  if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)return;
  const r=host.getBoundingClientRect();
  ray.setFromCamera({x:(e.clientX-r.left)*2/w-1,y:1-(e.clientY-r.top)*2/h},cam);
  let o=ray.intersectObjects(groups,true)[0]?.object;
  while(o&&o.userData.step===undefined)o=o.parent;
  if(o)select(o.userData.step);
 });
 function placePins(){
  const occupied=[];
  const r=host.getBoundingClientRect();
  const title=document.querySelector('.title').getBoundingClientRect();
  const viewbar=document.querySelector('.viewbar').getBoundingClientRect();
  for(const i of [active,...pins.map((_,k)=>k).filter(k=>k!==active)]){
   let p=anchors[i].clone().project(cam),x=w*(p.x+1)/2,y=h*(1-p.y)/2-13;
   const pin=pins[i],width=pin.offsetWidth||100,ht=pin.offsetHeight||48;
   const pad=width/2+5;
   const off=x<0||x>w||y>h-65||y<0;
   x=Math.min(w-pad,Math.max(pad,x));
   const clear=Math.max(10,x-pad<title.right-r.left+8?title.bottom-r.top+9:0,
     x+pad>viewbar.left-r.left-8?viewbar.bottom-r.top+9:0);
   if(i!==active&&y<ht+clear-14){pin.style.visibility='hidden';continue;}
   y=Math.max(ht+clear,y);
   const blocked=occupied.some(([a,b,c])=>Math.abs(x-a)<pad+c&&Math.abs(y-b)<ht+8);
   pin.style.visibility=off||blocked?'hidden':'visible';
   if(off||blocked)continue;
   occupied.push([x,y,pad]);pin.style.left=x+'px';pin.style.top=y+'px';
  }
 }
 function animate(t,progress){
  for(const {im,i,r,y,h} of particles){
   for(let j=0;j<im.count;j++){
    const f=(t*(.3+j%5*.042)+j*.618)%1,a=j*2.39+.16*Math.sin(9*f),d=r*Math.sqrt(.12+j%11*.08);
    const s=(active===i?1.3:.78)*(.35+Math.sin(f*Math.PI));
    im.setMatrixAt(j,stepMatrix.makeScale(s,s,s).setPosition(d*Math.cos(a),y+(i===3?1-f:f)*h,d*Math.sin(a)));
   }
   im.instanceMatrix.needsUpdate=true;
  }
  for(const {f,i} of fan)f.rotation.y=(i+1)*.6+t*2;
  for(const {idx,curve,dot} of streams){
   dot.visible=idx===active||active===6&&idx===5;
   if(!dot.visible)continue;
   for(let j=0;j<dot.count;j++){
    curve.getPointAt((t*.48+j/dot.count)%1,dest);
    dot.setMatrixAt(j,stepMatrix.makeScale(1.28,1.28,1.28).setPosition(dest));
   }
   dot.instanceMatrix.needsUpdate=true;
  }
  for(const {o,top,y,h,i,from,to} of liquids){
   const ratio=active===i?T.MathUtils.smoothstep(progress-i*100,0,71):1;
   o.material.color.lerpColors(from,to,ratio);
   top.material.color.copy(o.material.color);
   const s=i===6?(.025+.975*T.MathUtils.clamp((progress-500)/200,0,1)):i===0?1-.2*Math.min(1,progress/100):1;
   o.scale.y=s;o.position.y=y+h*s/2;top.position.y=y+h*s;
  }
  drops.forEach((o,j)=>{
   const f=(t*.91+j/5)%1;
   o.position.y=1.62-1.4*f*f;
   o.visible=progress>500&&progress<700&&o.position.y>liquids.at(-1).top.position.y;
  });
  rings.forEach((r,i)=>{r.visible=i===active;r.scale.setScalar(1+.045*Math.sin(t*3));});
 }
 let last=-1;
 function tick(now,progress){
  if(flight){
   const {time,old,look,from,to,start,zoom}=flight;
   const f=T.MathUtils.smoothstep(now-time,0,560);
   controls.target.lerpVectors(old,look,f);cam.position.lerpVectors(from,to,f);
   cam.zoom=start+(zoom-start)*f;cam.updateProjectionMatrix();dirty=true;if(f===1)flight=null;
  }
  controls.update();
  if(!dirty&&progress===last)return;
  animate(progress*.067,progress);last=progress;
  render.render(scene,cam);if(dirty)placePins();dirty=false;
 }
 return {tick,get near(){return near;},
  focus(flag){near=flag;aim();},
  highlight(i){active=i;dirty=true;if(near)aim();},
  cut(on){shells.forEach(o=>o.visible=!on||o.material.transparent);liquids.forEach(({o})=>o.material.opacity=on?.36:.83);dirty=true;},
  refresh(){dirty=true;}
 };
}
