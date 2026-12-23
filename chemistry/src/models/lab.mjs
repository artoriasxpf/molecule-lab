import * as T from 'three';
import {positive,count,clamp,metal,glass,liquid,solid,mesh,cylinder,ring,box,segment,group,port,result,fluidColumn,ticks,colorOf} from './core.mjs';

// All dimensions are scene units, y-up, origin at device base unless noted.
export function createBeaker({id='beaker',radius=.65,height=1.45,level=.45,color=0x70c5e0,graduations=10}={}){
  positive(radius,'radius');positive(height,'height');const g=group(id,'beaker'),gm=glass();
  const wall=cylinder(g,radius,radius,height,gm,0,height/2,0,true);
  cylinder(g,radius,radius,.045*height,gm,0,.0225*height);
  ring(g,radius,.018*radius,gm,0,height);ticks(g,radius,.12*height,.75*height,graduations);
  // Small pouring lip, intentionally stylized.
  segment(g,[radius*.96,height,0],[radius*1.16,height-.055*height,0],radius*.025,gm);
  const fluid=fluidColumn(g,radius*.955,.048*height,.9*height,color);fluid.setLevel(level);
  return result(g,{top:port([0,height,0],[0,1,0]),pour:port([radius*1.16,height,0],[1,0,0])},{setLevel:(f,c)=>fluid.setLevel(f,c),setTransparent:on=>{wall.material.opacity=on?.12:.36;}});
}

export function createBurette({id='burette',radius=.105,height=2.8,level=.75,color=0x81cde0,graduations=20,stand=true}={}){
  positive(radius,'radius');positive(height,'height');const g=group(id,'burette'),gm=glass(),sm=metal(),handleMat=solid(0x287c9b);
  const tip=.24*height,body=.72*height;
  cylinder(g,radius,radius,body,gm,0,tip+body/2,0,true);ring(g,radius,.012,gm,0,tip+body);
  cylinder(g,radius*.85,radius*.27,.10*height,gm,0,tip-.05*height);
  cylinder(g,radius*.24,radius*.13,.14*height,gm,0,.07*height);
  const valve=segment(g,[-radius*.95,tip-.07*height,0],[radius*.95,tip-.07*height,0],radius*.38,solid(0xced7de));
  const knob=new T.Group();knob.position.set(0,tip-.07*height,0);g.add(knob);
  box(knob,radius*2.6,radius*.32,radius*.65,handleMat);ticks(g,radius,tip+.04*height,body*.85,graduations);
  const fluid=fluidColumn(g,radius*.92,tip,body*.98,color);fluid.setLevel(level);
  if(stand){box(g,radius*9,.045*height,radius*7,sm,-radius*4,.02*height,0);cylinder(g,radius*.25,radius*.25,height*1.04,sm,-radius*4,height*.52);segment(g,[-radius*4,height*.68,0],[-radius,height*.68,0],radius*.25,sm);ring(g,radius*1.15,radius*.18,sm,0,height*.68);}
  return result(g,{fill:port([0,tip+body,0],[0,1,0]),outlet:port([0,0,0],[0,-1,0])},{setLevel:(f,c)=>fluid.setLevel(f,c),setValve:f=>{knob.rotation.x=clamp(f)*Math.PI/2;},valve});
}

export function createCondenser({id='condenser',length=2.2,radius=.23,coreRadius=.07,coolantColor=0x5cc7e5,coolantLevel=.8}={}){
  positive(length,'length');positive(radius,'radius');positive(coreRadius,'coreRadius');if(coreRadius>=radius*.8)throw Error('coreRadius too large');
  const g=group(id,'condenser'),gm=glass(),mat=liquid(coolantColor,.22);
  // Liebig-style straight central tube, separate cooling jacket; horizontal along x.
  const axis=(y,r,l,m)=>{const o=cylinder(g,r,r,l,m,0,y,0,true);o.rotation.z=Math.PI/2;return o;};
  axis(0,coreRadius,length*1.22,gm);axis(0,radius,length,gm);
  // Explicit annular jacket: inner core not interpreted as cooling water.
  const ends=[-length/2,length/2];for(const x of ends){const o=mesh(g,new T.RingGeometry(coreRadius,radius,48),gm,x,0,0);o.rotation.y=Math.PI/2;}
  const coolant=axis(0,radius*.93,length*.97,mat);
  // translucent colored shell indicates coolant, not a physical fluid-level cross section.
  function setCoolant(f,c){f=clamp(f);coolant.visible=f>0;mat.opacity=.30*f;colorOf(mat,c);}setCoolant(coolantLevel);
  segment(g,[-length*.36,-radius,0],[-length*.36,-radius*2.1,0],radius*.18,gm);
  segment(g,[length*.36,radius,0],[length*.36,radius*2.1,0],radius*.18,gm);
  return result(g,{vaporIn:port([-length*.61,0,0],[-1,0,0]),productOut:port([length*.61,0,0],[1,0,0]),coolantIn:port([-length*.36,-radius*2.1,0],[0,-1,0]),coolantOut:port([length*.36,radius*2.1,0],[0,1,0])},{setCoolant});
}

export function createTestTube({id='test-tube',radius=.16,height=1.3,level=.3,color=0x70b7dc}={}){
  positive(radius,'radius');positive(height,'height');if(height<=radius*2)throw Error('height too small');
  const g=group(id,'test-tube'),gm=glass();
  cylinder(g,radius,radius,height-radius,gm,0,(height+radius)/2,0,true);
  mesh(g,new T.SphereGeometry(radius,32,16,0,Math.PI*2,Math.PI/2,Math.PI/2),gm,0,radius);
  ring(g,radius,radius*.065,gm,0,height);
  const fluid=fluidColumn(g,radius*.91,radius,height-radius*1.08,color);fluid.setLevel(level);
  return result(g,{top:port([0,height,0],[0,1,0])},{setLevel:(f,c)=>fluid.setLevel(f,c)});
}
export function createFlask({id='flask',radius=.52,height=1.45,level=.4,color=0x74c7e2,shape='conical'}={}){
  positive(radius,'radius');positive(height,'height');const g=group(id,'flask'),gm=glass(),body=height*.7,neck=radius*.28;
  const profile=shape==='round'?[[0,0],[radius*.70,body*.12],[radius,body*.47],[radius*.76,body*.81],[neck,body]]:[[0,0],[radius*.9,0],[radius,body*.10],[neck,body]];
  const pts=profile.map(([r,y])=>new T.Vector2(r,y));
  mesh(g,new T.LatheGeometry(pts,64),gm);cylinder(g,neck,neck,height-body,gm,0,(height+body)/2,0,true);ring(g,neck,neck*.08,gm,0,height);
  let fluid;
  const mat=liquid(color);
  // Clip the same lathed profile at the liquid surface; level is a height fraction, not volume fraction.
  function setLevel(f,c){f=clamp(f);colorOf(mat,c);const h=body*f;if(fluid){fluid.geometry.dispose();g.remove(fluid);fluid=null;}if(h<=0)return;
    const a=[[0,0]];for(let i=1;i<profile.length;i++){const [r,y]=profile[i];const [pr,py]=profile[i-1];if(y<=h){a.push([r*.95,y]);continue;}if(py<h){a.push([(pr+(r-pr)*(h-py)/(y-py))*.95,h]);break;}}
    a.push([0,h]);fluid=mesh(g,new T.LatheGeometry(a.map(([r,y])=>new T.Vector2(r,y)),48),mat);
  }setLevel(level);
  return result(g,{top:port([0,height,0],[0,1,0])},{setLevel});
}
export function createFunnel({id='funnel',radius=.45,height=.85,filter=false}={}){
  positive(radius,'radius');positive(height,'height');const g=group(id,'funnel'),gm=glass();
  cylinder(g,radius,radius*.10,height*.62,gm,0,height*.69,0,true);
  cylinder(g,radius*.10,radius*.10,height*.38,gm,0,height*.19,0,true);ring(g,radius,radius*.025,gm,0,height);
  if(filter)cylinder(g,radius*.92,radius*.12,height*.56,solid(0xece3d3),0,height*.70,0,true);
  return result(g,{inlet:port([0,height,0],[0,1,0]),outlet:port([0,0,0],[0,-1,0])});
}
export function createStand({id='stand',height=2.4,width=.85,clampHeight=1.6}={}){
  positive(height,'height');positive(width,'width');const g=group(id,'stand'),m=metal(0x627984);
  box(g,width,.09,width*.7,m,0,.045);cylinder(g,.035,.035,height,m,0,height/2);
  const arm=new T.Group();g.add(arm);segment(arm,[0,0,0],[width*.5,0,0],.026,m);ring(arm,width*.14,.023,m,width*.64,0);
  function setClampHeight(y){arm.position.y=Math.min(height,Math.max(.1,Number.isFinite(y)?y:.1));}setClampHeight(clampHeight);
  return result(g,{}, {setClampHeight});
}
export function createHeater({id='heater',width=.8,height=.22,active=false}={}){
  positive(width,'width');positive(height,'height');const g=group(id,'heater'),m=metal(0x8c9ca4),coil=new T.MeshStandardMaterial({color:0x455763,emissive:0xff6600,emissiveIntensity:0});
  box(g,width,height,width,m,0,height/2);for(let i=1;i<=3;i++)ring(g,width*i*.13,.015,coil,0,height+.012);
  function setActive(on){coil.emissiveIntensity=on?1.4:0;}setActive(active);
  return result(g,{platform:port([0,height+.03,0],[0,1,0])},{setActive});
}
export function createGasJar({id='gas-jar',radius=.33,height=1.25,gasColor=0x78b3e0,gasFraction=0}={}){
  positive(radius,'radius');positive(height,'height');const g=group(id,'gas-jar'),gm=glass();
  cylinder(g,radius,radius,height,gm,0,height/2,0,true);cylinder(g,radius,radius,.025,gm,0,.0125);ring(g,radius,.015,gm,0,height);
  const volume=fluidColumn(g,radius*.94,.025,height-.05,gasColor);
  // colored visualization is a symbolic fill fraction, not a real gas boundary.
  volume.mesh.material.opacity=.20;volume.setLevel(gasFraction);
  return result(g,{opening:port([0,height,0],[0,1,0])},{setGasFraction:(f,c)=>volume.setLevel(f,c)});
}
