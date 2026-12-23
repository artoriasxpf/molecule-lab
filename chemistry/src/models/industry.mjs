import * as T from 'three';
import {positive,count,clamp,metal,glass,solid,mesh,cylinder,ring,box,sphere,segment,group,port,result} from './core.mjs';

export function createReactorTower({id='reactor',radius=.55,height=3.1,catalystBeds=2,color=0xa6b9c3,cutaway=false}={}){
  positive(radius,'radius');positive(height,'height');count(catalystBeds,'catalystBeds',8);
  const g=group(id,'reactor'),mat=metal(color),inner=solid(0x997249),leg=metal(0x5b707d);
  const bottom=height*.14,body=height*.72,top=bottom+body;
  const shell=cylinder(g,radius,radius,body,mat,0,bottom+body/2,0,true);
  const dome1=mesh(g,new T.SphereGeometry(radius,48,24,0,Math.PI*2,0,Math.PI/2),mat,0,top,0);
  dome1.scale.y=height*.14/radius;
  const dome2=mesh(g,new T.SphereGeometry(radius,48,24,0,Math.PI*2,Math.PI/2,Math.PI/2),mat,0,bottom,0);dome2.scale.y=dome1.scale.y;
  for(const y of [bottom,top])ring(g,radius,radius*.055,mat,0,y);
  const bedGroup=new T.Group();g.add(bedGroup);for(let i=0;i<catalystBeds;i++){
    const y=bottom+body*(i+1)/(catalystBeds+1);
    cylinder(bedGroup,radius*.90,radius*.90,body*.12/catalystBeds,inner,0,y);
    ring(bedGroup,radius*.91,radius*.025,leg,0,y);
  }
  for(let i=0;i<3;i++){const a=i*2*Math.PI/3;box(g,radius*.17,height*.19,radius*.17,leg,Math.cos(a)*radius*.78,height*.095,Math.sin(a)*radius*.78);}
  const feedY=bottom+body*.12,exitY=top-body*.12;
  segment(g,[-radius,feedY,0],[-radius*1.48,feedY,0],radius*.16,mat);
  segment(g,[radius,exitY,0],[radius*1.48,exitY,0],radius*.16,mat);
  function setCutaway(on){ // half-shell removal is a display state, not an operating state
    shell.geometry.dispose();shell.geometry=new T.CylinderGeometry(radius,radius,body,48,1,true,on?Math.PI/2:0,on?Math.PI:Math.PI*2);
    dome1.visible=!on;dome2.visible=!on;bedGroup.visible=!!on;
  }
  setCutaway(cutaway);
  return result(g,{feed:port([-radius*1.48,feedY,0],[-1,0,0]),product:port([radius*1.48,exitY,0],[1,0,0])},{setCutaway});
}

export function createHeatExchanger({id='heat-exchanger',length=2.5,radius=.42,tubeCount=7,cutaway=false,color=0xa2afb7}={}){
  positive(length,'length');positive(radius,'radius');count(tubeCount,'tubeCount',37);
  const g=group(id,'heat-exchanger'),mat=metal(color),copper=metal(0xc68c5c),base=metal(0x526674);
  const shell=cylinder(g,radius,radius,length,mat,0,radius*1.45,0,true);shell.rotation.z=Math.PI/2;
  const cy=radius*1.45,ends=[];
  for(const x of [-length/2,length/2]){const cap=cylinder(g,radius*1.06,radius*1.06,radius*.16,mat,x,cy);cap.rotation.z=Math.PI/2;ends.push(cap);}
  const internals=new T.Group();g.add(internals);
  // evenly distributed tube bundle, not a design-grade mechanical layout.
  for(let i=0;i<tubeCount;i++){const r=radius*.73*Math.sqrt((i+.5)/tubeCount),theta=i*2.399963;const y=cy+r*Math.cos(theta),z=r*Math.sin(theta);
    segment(internals,[-length*.48,y,z],[length*.48,y,z],radius*.24/Math.sqrt(tubeCount),copper);}
  for(const x of [-length*.27,length*.27])box(g,radius*.28,cy,radius*1.45,base,x,cy/2);
  segment(g,[-length*.3,cy+radius,0],[-length*.3,cy+radius*1.65,0],radius*.18,mat);
  segment(g,[length*.3,cy+radius,0],[length*.3,cy+radius*1.65,0],radius*.18,mat);
  segment(g,[-length*.5,cy,0],[-length*.65,cy,0],radius*.2,mat);
  segment(g,[length*.5,cy,0],[length*.65,cy,0],radius*.2,mat);
  function setCutaway(on){shell.visible=!on;internals.visible=!!on;ends.forEach(e=>e.visible=!on);}setCutaway(cutaway);
  return result(g,{tubeIn:port([-length*.65,cy,0],[-1,0,0]),tubeOut:port([length*.65,cy,0],[1,0,0]),shellIn:port([length*.3,cy+radius*1.65,0],[0,1,0]),shellOut:port([-length*.3,cy+radius*1.65,0],[0,1,0])},{setCutaway});
}

export function createCompressor({id='compressor',radius=.48,length=1.6,color=0x638ba0,cutaway=false}={}){
  positive(radius,'radius');positive(length,'length');const g=group(id,'compressor'),mat=metal(color),dark=metal(0x455664),rotorMat=metal(0xb9c3cc);
  const cy=radius*1.4;
  box(g,length*1.25,radius*.23,radius*2.6,dark,0,radius*.115);
  const casing=cylinder(g,radius,radius,length*.48,mat,-length*.20,cy);casing.rotation.z=Math.PI/2;
  const motor=cylinder(g,radius*.68,radius*.68,length*.55,dark,length*.26,cy);motor.rotation.z=Math.PI/2;
  for(let i=0;i<7;i++){const r=ring(g,radius*.70,radius*.035,mat,length*.02+i*length*.07,cy);r.rotation.set(0,Math.PI/2,0);}
  segment(g,[-length*.42,cy,0],[-length*.68,cy,0],radius*.30,mat);
  segment(g,[-length*.20,cy+radius,0],[-length*.20,cy+radius*1.5,0],radius*.24,mat);
  const rotor=new T.Group();rotor.position.set(-length*.20,cy,0);g.add(rotor);
  const shaft=cylinder(rotor,radius*.14,radius*.14,length*.48,rotorMat);shaft.rotation.z=Math.PI/2;
  for(let i=0;i<8;i++){const blade=box(rotor,length*.08,radius*.68,radius*.10,rotorMat,0,0,0);blade.rotation.x=i*Math.PI/4;blade.position.y=Math.cos(i*Math.PI/4)*radius*.40;blade.position.z=Math.sin(i*Math.PI/4)*radius*.40;}
  function setCutaway(on){casing.visible=!on;rotor.visible=!!on;}setCutaway(cutaway);
  return result(g,{inlet:port([-length*.68,cy,0],[-1,0,0]),outlet:port([-length*.20,cy+radius*1.5,0],[0,1,0])},{setCutaway,setRotation:radians=>{if(Number.isFinite(radians))rotor.rotation.x=radians;}});
}
export function createStorageTank({id='storage-tank',radius=.65,height=1.7,level=.5,cutaway=false}={}){
  positive(radius,'radius');positive(height,'height');const g=group(id,'storage-tank'),m=metal(),fluid=solid(0x70bcd4);
  const shell=cylinder(g,radius,radius,height,m,0,height/2,0,true);cylinder(g,radius,radius,.055,m,0,.0275);const lid=cylinder(g,radius,radius,.06,m,0,height);
  const fill=cylinder(g,radius*.94,radius*.94,1,fluid);const y=height*.15;
  segment(g,[radius,y,0],[radius*1.5,y,0],radius*.12,m);
  function setLevel(f,c){f=clamp(f);fill.visible=f>0;fill.scale.y=Math.max(1e-6,height*.94*f);fill.position.y=.03+height*.94*f/2;if(c!==undefined)fluid.color.set(c);}
  function setCutaway(on){shell.visible=!on;lid.visible=!on;}setLevel(level);setCutaway(cutaway);
  return result(g,{inlet:port([0,height+.03,0],[0,1,0]),outlet:port([radius*1.5,y,0],[1,0,0])},{setLevel,setCutaway});
}
export function createSeparator({id='separator',radius=.54,length=2.4,level=.45,cutaway=false}={}){
  positive(radius,'radius');positive(length,'length');const g=group(id,'separator'),m=metal(),fm=solid(0x5dbbd1),cy=radius*1.5;
  const shell=cylinder(g,radius,radius,length,m,0,cy,0,true);shell.rotation.z=Math.PI/2;
  for(const x of [-length/2,length/2]){const cap=cylinder(g,radius,radius,.06,m,x,cy);cap.rotation.z=Math.PI/2;}
  let fill;function setLevel(f,c){f=clamp(f);if(c!==undefined)fm.color.set(c);if(fill){fill.geometry.dispose();g.remove(fill);fill=null;}if(!f)return;
    const surface=-radius+2*radius*f;const shape=new T.Shape();const start=Math.asin(surface/radius);
    const a=Math.PI-start,b=2*Math.PI+start;shape.moveTo(radius*Math.cos(a),radius*Math.sin(a));
    shape.absarc(0,0,radius,a,b,false);shape.closePath();
    const geom=new T.ExtrudeGeometry(shape,{depth:length*.94,bevelEnabled:false,curveSegments:32});geom.translate(0,0,-length*.47);fill=mesh(g,geom,fm,0,cy);fill.rotation.y=Math.PI/2;fill.visible=!shell.visible;
  }
  function setCutaway(on){shell.visible=!on;if(fill)fill.visible=!!on;}setLevel(level);setCutaway(cutaway);
  segment(g,[-length*.28,cy+radius,0],[-length*.28,cy+radius*1.6,0],radius*.13,m);
  segment(g,[length*.28,cy+radius,0],[length*.28,cy+radius*1.6,0],radius*.13,m);
  segment(g,[length*.28,cy-radius,0],[length*.28,cy-radius*1.4,0],radius*.13,m);
  return result(g,{feed:port([-length*.28,cy+radius*1.6,0],[0,1,0]),gas:port([length*.28,cy+radius*1.6,0],[0,1,0]),liquid:port([length*.28,cy-radius*1.4,0],[0,-1,0])},{setLevel,setCutaway});
}
export function createValve({id='valve',radius=.13,length=.55,open=.5}={}){
  positive(radius,'radius');positive(length,'length');const g=group(id,'valve'),m=metal();
  segment(g,[-length/2,0,0],[length/2,0,0],radius,m);sphere(g,radius*1.4,m);
  segment(g,[0,0,0],[0,radius*2.2,0],radius*.33,m);
  const wheel=ring(g,radius*1.5,radius*.17,solid(0xbc463b),0,radius*2.3);const cross=segment(g,[-radius*1.45,radius*2.3,0],[radius*1.45,radius*2.3,0],radius*.13,solid(0xbc463b));
  function setOpen(f){f=clamp(f);wheel.rotation.z=f*Math.PI;cross.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(Math.cos(f*Math.PI),0,Math.sin(f*Math.PI)));g.userData.open=f;}setOpen(open);
  return result(g,{inlet:port([-length/2,0,0],[-1,0,0]),outlet:port([length/2,0,0],[1,0,0])},{setOpen});
}
export function createPump({id='pump',radius=.35,length=.95,cutaway=false}={}){
  positive(radius,'radius');positive(length,'length');const g=group(id,'pump'),m=metal(0x537d92),cy=radius*1.3;
  box(g,length,.1,radius*2.1,metal(),0,.05);
  const housing=cylinder(g,radius,radius,radius*.64,m,-length*.15,cy);housing.rotation.z=Math.PI/2;
  const rotor=new T.Group();rotor.position.set(-length*.15,cy,0);g.add(rotor);
  for(let i=0;i<6;i++){const a=i*Math.PI/3;const b=box(rotor,radius*.22,radius*.7,radius*.11,metal(0xc4c8ca),0,Math.cos(a)*radius*.38,Math.sin(a)*radius*.38);b.rotation.x=a;}
  segment(g,[-length*.35,cy,0],[-length*.65,cy,0],radius*.23,m);
  segment(g,[-length*.15,cy+radius,0],[-length*.15,cy+radius*1.55,0],radius*.2,m);
  function setCutaway(on){housing.visible=!on;rotor.visible=!!on;}setCutaway(cutaway);
  return result(g,{inlet:port([-length*.65,cy,0],[-1,0,0]),outlet:port([-length*.15,cy+radius*1.55,0],[0,1,0])},{setCutaway,setRotation:r=>{if(Number.isFinite(r))rotor.rotation.x=r;}});
}
