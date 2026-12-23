import * as T from 'three';
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,Number.isFinite(x)?x:a));
export function positive(n,label){if(!Number.isFinite(n)||n<=0)throw new RangeError(label+' must be positive');return n;}
export function count(n,label,max=5000){if(!Number.isInteger(n)||n<1||n>max)throw new RangeError(label+' out of range');return n;}
export function vec(p){if(p?.isVector3)return p.clone();if(!Array.isArray(p)||p.length!==3||!p.every(Number.isFinite))throw Error('Expected [x,y,z]');return new T.Vector3(...p);}
export const metal=(color=0x8e9da6)=>new T.MeshStandardMaterial({color,metalness:.58,roughness:.32});
export const glass=(color=0x9acfe0)=>new T.MeshStandardMaterial({color,transparent:true,opacity:.19,depthWrite:false,side:T.DoubleSide,roughness:.15});
export const liquid=(color=0x58bad5,opacity=.65)=>new T.MeshStandardMaterial({color,transparent:opacity<1,opacity,depthWrite:opacity===1,roughness:.24});
export const solid=(color=0x647b89)=>new T.MeshStandardMaterial({color,roughness:.55});
export function mesh(g,geo,mat,x=0,y=0,z=0){const o=new T.Mesh(geo,mat);o.position.set(x,y,z);g.add(o);return o;}
export function cylinder(g,r1,r2,h,mat,x=0,y=0,z=0,open=false){return mesh(g,new T.CylinderGeometry(r1,r2,h,48,1,open),mat,x,y,z);}
export function ring(g,r,t,mat,x=0,y=0,z=0){const m=mesh(g,new T.TorusGeometry(r,t,12,64),mat,x,y,z);m.rotation.x=Math.PI/2;return m;}
export function box(g,w,h,d,mat,x=0,y=0,z=0){return mesh(g,new T.BoxGeometry(w,h,d),mat,x,y,z);}
export function sphere(g,r,mat,x=0,y=0,z=0){return mesh(g,new T.SphereGeometry(r,24,16),mat,x,y,z);}
export function segment(g,a,b,r,mat){a=vec(a);b=vec(b);const d=b.clone().sub(a);if(d.lengthSq()<1e-14)throw Error('Zero-length segment');const o=cylinder(g,r,r,d.length(),mat);o.position.copy(a.clone().add(b).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o;}
export function group(id,type){const g=new T.Group();g.name=id||type;g.userData={pickId:id||type,type};return g;}
export function port(position,direction){return {position:vec(position),direction:vec(direction).normalize()};}
export function worldPort(asset,name){const p=asset.ports[name];if(!p)throw Error('Unknown port '+name);asset.object.updateWorldMatrix(true,false);return {position:asset.object.localToWorld(p.position.clone()),direction:p.direction.clone().transformDirection(asset.object.matrixWorld)};}
export function result(object,ports={},api={}){return {object,ports,...api};}
export function colorOf(mat,color){if(color!==undefined)mat.color.set(color);}
export function fluidColumn(g,r,bottom,height,color,initial=0){const mat=liquid(color);const m=cylinder(g,r,r,1,mat);return {mesh:m,setLevel(f,color){f=clamp(f);m.visible=f>0;m.scale.y=Math.max(1e-6,height*f);m.position.y=bottom+height*f/2;colorOf(mat,color);}};}
export function ticks(g,r,bottom,height,divisions=10){count(divisions,'divisions',100);const mat=solid(0x405767);for(let i=0;i<=divisions;i++){const len=i%5===0?.18:.09;box(g,len*r,.009*height,.012*r,mat,-r*.28,bottom+height*i/divisions,r+.009*r);}}
export function disposeAsset(asset){const gs=new Set(),ms=new Set(),ts=new Set();asset.object.traverse(o=>{if(o.geometry)gs.add(o.geometry);for(const m of o.material?[].concat(o.material):[]){ms.add(m);for(const v of Object.values(m))if(v?.isTexture)ts.add(v);}});asset.object.removeFromParent();gs.forEach(x=>x.dispose());ms.forEach(x=>x.dispose());ts.forEach(x=>x.dispose());}
