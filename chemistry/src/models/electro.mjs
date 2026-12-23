import * as T from 'three';
import {positive,clamp,metal,glass,solid,box,cylinder,segment,group,port,result} from './core.mjs';
export function createElectrode({id='electrode',width=.24,height=1.2,depth=.055,color=0xb9a483}={}){
  positive(width,'width');positive(height,'height');positive(depth,'depth');const g=group(id,'electrode');
  box(g,width,height,depth,metal(color),0,height/2);
  return result(g,{terminal:port([0,height,0],[0,1,0])});
}
export function createElectrolyticCell({id='electrolytic-cell',width=1.75,height=1,depth=.85,level=.65,color=0x6ebed4,leftColor=0xaeb7bc,rightColor=0xaeb7bc}={}){
  [width,height,depth].forEach((x,i)=>positive(x,['width','height','depth'][i]));const g=group(id,'electrolytic-cell'),gm=glass();
  const t=height*.025;box(g,width,t,depth,gm,0,t/2);for(const x of [-width/2,width/2])box(g,t,height,depth,gm,x,height/2);
  for(const z of [-depth/2,depth/2])box(g,width,height,t,gm,0,height/2,z);
  const fm=new T.MeshStandardMaterial({color,transparent:true,opacity:.44,depthWrite:false});
  const fill=box(g,width-t*2,1,depth-t*2,fm);
  const a=createElectrode({id:id+'-left',height:height*1.18,width:width*.15,color:leftColor}),b=createElectrode({id:id+'-right',height:height*1.18,width:width*.15,color:rightColor});
  a.object.position.set(-width*.30,height*.10,0);b.object.position.set(width*.30,height*.10,0);g.add(a.object,b.object);
  function setLevel(f,c){f=clamp(f);fill.visible=f>0;fill.scale.y=Math.max(1e-6,(height-t)*f);fill.position.y=t+(height-t)*f/2;if(c!==undefined)fm.color.set(c);}setLevel(level);
  return result(g,{left:port([-width*.30,height*1.28,0],[0,1,0]),right:port([width*.30,height*1.28,0],[0,1,0])},{setLevel,electrodes:[a,b]});
}
export function createSaltBridge({id='salt-bridge',span=1.3,height=.5,radius=.065,color=0xcad6b1}={}){
  [span,height,radius].forEach(x=>positive(x,'dimension'));const g=group(id,'salt-bridge');
  const curve=new T.CatmullRomCurve3([[-span/2,0,0],[-span/2,height*.75,0],[-span*.35,height,0],[span*.35,height,0],[span/2,height*.75,0],[span/2,0,0]].map(a=>new T.Vector3(...a)));
  g.add(new T.Mesh(new T.TubeGeometry(curve,64,radius,12,false),new T.MeshStandardMaterial({color,opacity:.65,transparent:true,depthWrite:false})));
  return result(g,{left:port([-span/2,0,0],[0,-1,0]),right:port([span/2,0,0],[0,-1,0])},{curve});
}
export function createPowerSupply({id='power-supply',width=.72,height=.4,depth=.4,active=false}={}){
  [width,height,depth].forEach(x=>positive(x,'dimension'));const g=group(id,'power-supply'),m=solid(0x344b5a),led=new T.MeshStandardMaterial({color:0x51cda0,emissive:0x36e2a1,emissiveIntensity:active?1.4:0});
  box(g,width,height,depth,m,0,height/2);
  cylinder(g,.045,.045,.08,solid(0xb83e39),-width*.30,height+.04);
  cylinder(g,.045,.045,.08,solid(0x252b30),width*.30,height+.04);
  box(g,width*.4,height*.25,.012,led,0,height*.68,depth/2+.01);
  // Positive and negative terminals; UI must label voltage separately.
  return result(g,{positive:port([-width*.30,height+.08,0],[0,1,0]),negative:port([width*.30,height+.08,0],[0,1,0])},{setActive:on=>{led.emissiveIntensity=on?1.4:0;}});
}
export function createWire({id='wire',points,radius=.025,color=0x2b4c5a}={}){
  positive(radius,'radius');if(!Array.isArray(points)||points.length<2)throw Error('Need at least two points');
  const g=group(id,'wire'),curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
  g.add(new T.Mesh(new T.TubeGeometry(curve,64,radius,12,false),solid(color)));return result(g,{}, {curve});
}
export function createGalvanicCell({id='galvanic-cell',gap=1.5,leftColor=0x9ba5b1,rightColor=0xc68550}={}){
  positive(gap,'gap');const g=group(id,'galvanic-cell');
  const left=createElectrolyticCell({id:id+'-left',width:.85,depth:.7,leftColor,rightColor:leftColor}),right=createElectrolyticCell({id:id+'-right',width:.85,depth:.7,leftColor:rightColor,rightColor});
  // One electrode per half-cell; remove the extra display electrode.
  left.electrodes[1].object.visible=false;right.electrodes[0].object.visible=false;
  left.object.position.x=-gap/2;right.object.position.x=gap/2;g.add(left.object,right.object);
  const bridge=createSaltBridge({span:gap,height:.58});bridge.object.position.y=.50;g.add(bridge.object);
  const a=[-gap/2-.85*.30,1.28,0],b=[gap/2+.85*.30,1.28,0];const wire=createWire({points:[a,[a[0],1.6,0],[b[0],1.6,0],b]});g.add(wire.object);
  return result(g,{left:port(a,[0,1,0]),right:port(b,[0,1,0])},{left,right,bridge,wire});
}
