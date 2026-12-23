import * as T from 'three';
import {box,cylinder,ring,segment,group,solid,metal,glass,mesh,port,result} from './core.mjs';

export function createColumn({id='column',height=2.7,radius=.47,cutaway=false,fractionator=false}={}){
 const g=group(id,'column'),m=metal(0xa3b6c3),dark=metal(0x5b7682),inters=new T.Group();g.add(inters);
 const shell=cylinder(g,radius,radius,height*.84,m,0,height*.5,0,true);
 cylinder(g,radius,radius,.09,m,0,height*.92);cylinder(g,radius,radius,.09,m,0,height*.08);
 for(let i=0;i<5;i++){const y=height*(.19+i*.15);ring(g,radius,radius*.045,dark,0,y);const tray=cylinder(inters,radius*.89,radius*.89,.035,solid(fractionator?[0x6aa3c1,0x7db4b3,0xd7b05e,0xc09160,0x8c9a94][i]:0x83a1ac),0,y);tray.material.side=T.DoubleSide;}
 for(const y of [height*.32,height*.67,height*.83])segment(g,[radius,y,0],[radius*1.4,y,0],radius*.1,dark);
 segment(g,[-radius,height*.24,0],[-radius*1.4,height*.24,0],radius*.12,dark);
 function setCutaway(on){shell.geometry.dispose();shell.geometry=new T.CylinderGeometry(radius,radius,height*.84,48,1,true,on?Math.PI/2:0,on?Math.PI:Math.PI*2);inters.visible=!!on;}
 setCutaway(cutaway);
 return result(g,{inlet:port([-radius*1.4,height*.24,0],[-1,0,0]),outlet:port([radius*1.4,height*.67,0],[1,0,0]),top:port([radius*1.4,height*.83,0],[1,0,0])},{setCutaway});
}
export function createClarifier({id='clarifier',radius=.75,height=1.25,cutaway=false}={}){
 const g=group(id,'clarifier'),m=metal(0x8aabb6),inters=new T.Group();g.add(inters);
 const shell=cylinder(g,radius,radius,height*.69,m,0,height*.54,0,true);
 cylinder(g,radius,radius*.18,height*.33,m,0,height*.19);
 const water=cylinder(inters,radius*.93,radius*.93,height*.38,solid(0x9cc9d4),0,height*.55);
 cylinder(inters,radius*.85,radius*.18,height*.23,solid(0xc1b494),0,height*.25);
 segment(g,[-radius,height*.7,0],[-radius*1.3,height*.7,0],radius*.12,m);
 segment(g,[radius,height*.65,0],[radius*1.3,height*.65,0],radius*.12,m);
 function setCutaway(on){shell.visible=!on;inters.visible=!!on;}setCutaway(cutaway);
 return result(g,{inlet:port([-radius*1.3,height*.7,0],[-1,0,0]),outlet:port([radius*1.3,height*.65,0],[1,0,0])},{setCutaway});
}
export function createFurnace({id='furnace',height=2.6,radius=.67,cutaway=false}={}){
 const g=group(id,'furnace'),m=metal(0x788a91),brick=solid(0x896953);
 const shape=[[0,.36],[.14,.72],[.44,1],[.72,.86],[.88,.48],[1,.43]].map(([y,r])=>new T.Vector2(r*radius,y*height));
 let outer=mesh(g,new T.LatheGeometry(shape,48),m);
 const internals=new T.Group();g.add(internals);
 for(let i=0;i<5;i++){const h=height*.14;const mat=solid([0xd38a42,0xbc7544,0xa47b56,0x89959f,0xa6b6bc][i]);cylinder(internals,radius*(i===4?.43:.8),radius*.75,h,mat,0,height*(.12+.15*i));}
 for(const a of [-1,1])segment(g,[a*radius*.75,height*.17,0],[a*radius*1.55,height*.17,0],radius*.13,brick);
 cylinder(g,radius*.52,radius*.52,height*.13,m,0,height*.95);
 function setCutaway(on){outer.geometry.dispose();outer.geometry=new T.LatheGeometry(shape,48,on?Math.PI/2:0,on?Math.PI:Math.PI*2);internals.visible=!!on;}setCutaway(cutaway);
 return result(g,{inlet:port([-radius*1.55,height*.17,0],[-1,0,0]),outlet:port([radius*1.55,height*.17,0],[1,0,0])},{setCutaway});
}
export function createIndustrialCell({id='cell',width=1.65,height=1.05,depth=1.15,membrane=false,cutaway=false}={}){
 const g=group(id,'cell'),m=metal(0x7a939e),internal=new T.Group();g.add(internal);
 box(g,width,height*.13,depth,m,0,height*.065);box(g,width,height,depth*.1,m,0,height*.5,-depth*.45);
 box(g,width*.08,height,depth,m,-width*.46,height*.5);box(g,width*.08,height,depth,m,width*.46,height*.5);
 const front=box(g,width,height,depth*.1,m,0,height*.5,depth*.45);const fluid=box(internal,width*.8,height*.48,depth*.74,solid(0x8cbdc8),0,height*.38);
 if(membrane)box(internal,width*.055,height*.82,depth*.78,glass(0xe4e3ba),0,height*.51);
 for(const x of [-width*.25,width*.25]){box(g,width*.12,height*.78,depth*.45,solid(0x454f5b),x,height*.82);ring(g,.08,.025,metal(0xbb966d),x,height*1.23);}
 function setCutaway(on){front.visible=!on;internal.visible=!!on;}setCutaway(cutaway);
 return result(g,{inlet:port([-width*.5,height*.52,0],[-1,0,0]),outlet:port([width*.5,height*.52,0],[1,0,0])},{setCutaway});
}
export function createSolidUnit({id='solid',width=1.45,cutaway=false}={}){
 const g=group(id,'solid-unit'),m=metal(0x879da6),rock=solid(0xaab5b7);
 box(g,width,.12,width*.8,m,0,.06);
 for(let i=0;i<14;i++){const x=(i%5-2)*width*.15,z=(Math.floor(i/5)-1)*width*.19;const o=mesh(g,new T.DodecahedronGeometry(width*.11,0),rock,x,.22+(i%3)*.09,z);o.rotation.set(i*.68,i*.38,i*.49);}
 return result(g,{inlet:port([-width*.5,.13,0],[-1,0,0]),outlet:port([width*.5,.13,0],[1,0,0])});
}
