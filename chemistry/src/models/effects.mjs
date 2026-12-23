import * as T from 'three';
import {positive,count,clamp,solid,group,result,vec} from './core.mjs';
const fract=x=>x-Math.floor(x);
const hash=(i,s=0)=>fract(Math.sin((i+1)*127.1+(s+1)*311.7)*43758.5453);
function pool(id,type,n,r,color){
  count(n,'count',5000);positive(r,'radius');const object=group(id,type),mat=solid(color);
  const particles=new T.InstancedMesh(new T.SphereGeometry(r,12,8),mat,n);particles.instanceMatrix.setUsage(T.DynamicDrawUsage);particles.frustumCulled=false;object.add(particles);
  const tmp=new T.Object3D();
  function draw(total,position,color){total=Math.round(clamp(total)*n);
    particles.count=total;for(let i=0;i<total;i++){const {p,scale=1}=position(i);tmp.position.copy(p);tmp.scale.setScalar(scale);tmp.updateMatrix();particles.setMatrixAt(i,tmp.matrix);}
    particles.instanceMatrix.needsUpdate=true;if(color!==undefined)mat.color.set(color);}
  return {object,mat,draw};
}
// All updates take absolute simulation time/state, so pause/reset/replay are deterministic.
export function createFlowParticles({id='flow',points,curve,count:n=64,radius=.035,color=0x4dbee0,speed=.20}={}){
  if(!curve){if(!Array.isArray(points)||points.length<2)throw Error('Need curve or path');curve=new T.CatmullRomCurve3(points.map(vec));}
  if(!Number.isFinite(speed))throw Error('speed must be finite');const p=pool(id,'flow',n,radius,color);
  function update({time=0,intensity=1,phase,color}={}){const f=Number.isFinite(phase)?phase:time*speed;p.draw(intensity,i=>({p:curve.getPointAt(fract(i/n+f))}),color);}update();
  return result(p.object,{}, {update,curve});
}
export function createBubbles({id='bubbles',count:n=80,radius=.035,vesselRadius=.5,height=1,color=0xa6e1f0,speed=.65}={}){
  positive(vesselRadius,'vesselRadius');positive(height,'height');positive(speed,'speed');const p=pool(id,'bubbles',n,radius,color);p.mat.transparent=true;p.mat.opacity=.57;p.mat.depthWrite=false;
  function update({time=0,intensity=1,level=1,color}={}){const h=height*clamp(level);p.draw(h>0?intensity:0,i=>{const a=hash(i)*Math.PI*2,r=vesselRadius*.90*Math.sqrt(hash(i,2)),f=fract(hash(i,3)+time*speed*(.6+.8*hash(i,1))/height);return {p:new T.Vector3(Math.cos(a)*r,f*h,Math.sin(a)*r),scale:.5+.7*hash(i,4)};},color);}update();
  return result(p.object,{}, {update});
}
export function createPrecipitate({id='precipitate',count:n=240,radius=.022,vesselRadius=.5,height=.8,color=0xe9ecec}={}){
  positive(vesselRadius,'vesselRadius');positive(height,'height');const p=pool(id,'precipitate',n,radius,color);
  function update({amount=0,settled=0,color}={}){p.draw(amount,i=>{const a=hash(i)*Math.PI*2,r=vesselRadius*.93*Math.sqrt(hash(i,2)),y=radius+(1-clamp(settled))*height*hash(i,3)+clamp(settled)*radius*2*hash(i,4);return {p:new T.Vector3(Math.cos(a)*r,y,Math.sin(a)*r),scale:.65+.6*hash(i,5)};},color);}update();
  return result(p.object,{}, {update});
}
export function createDrops({id='drops',count:n=12,radius=.036,start=[0,1,0],end=[0,0,0],color=0x70cde6,speed=1}={}){
  start=vec(start);end=vec(end);positive(speed,'speed');const p=pool(id,'drops',n,radius,color);
  function update({time=0,intensity=1,phase,color}={}){const t=Number.isFinite(phase)?phase:time*speed;p.draw(intensity,i=>{const f=fract(i/n+t);return {p:start.clone().lerp(end,f*f)};},color);}update();
  return result(p.object,{}, {update});
}
export function createDiffusion({id='diffusion',count:n=180,radius=.025,bounds=[1,1,1],color=0x5a9ddb}={}){
  bounds=vec(bounds);[bounds.x,bounds.y,bounds.z].forEach(x=>positive(x,'bounds'));const p=pool(id,'diffusion',n,radius,color);
  function update({time=0,spread=1,intensity=1,color}={}){const s=clamp(spread);p.draw(intensity,i=>{const v=[0,1,2].map(j=>Math.sin(time*(.7+hash(i,j+3))+hash(i,j)*Math.PI*2)*.5);return {p:new T.Vector3(v[0]*bounds.x*s,(v[1]*s+.5)*bounds.y,v[2]*bounds.z*s)};},color);}update();
  return result(p.object,{}, {update});
}
export function createColorTransition({from=0xffffff,to=0x2d78bf}={}){
  const a=new T.Color(from),b=new T.Color(to);return {color:f=>a.clone().lerp(b,clamp(f)),apply:(material,f)=>material.color.copy(a.clone().lerp(b,clamp(f)))};
}
export function createGlow({id='glow',radius=.25,color=0xffc879}={}){
  positive(radius,'radius');const g=group(id,'glow'),mat=new T.MeshStandardMaterial({color,emissive:color,emissiveIntensity:0,transparent:true,opacity:0,depthWrite:false});
  const m=new T.Mesh(new T.SphereGeometry(radius,20,12),mat);g.add(m);
  function update({intensity=0}={}){const f=clamp(intensity);m.visible=f>0;mat.emissiveIntensity=f*2;mat.opacity=f*.6;}update();
  return result(g,{}, {update});
}
// Generic dissolution/solid display: amount drives visible particles, position is schematic.
export function createSolidParticles({id='solids',count:n=100,radius=.035,vesselRadius=.5,color=0x8d949b}={}){
  const a=createPrecipitate({id,count:n,radius,vesselRadius,height:radius*4,color});
  return {...a,update:({remaining=1,color}={})=>a.update({amount:remaining,settled:1,color})};
}
