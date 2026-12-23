import * as T from 'three';
import {positive,count,metal,solid,sphere,segment,group,result,vec} from './core.mjs';
export const ELEMENT_STYLE={H:[0xffffff,.12],C:[0x39414b,.22],N:[0x3670d5,.21],O:[0xe33d39,.20],F:[0x79bd64,.19],Cl:[0x39a950,.25],S:[0xe4c33f,.25],P:[0xe28a36,.24],Na:[0x9b66d1,.28],K:[0x8455b5,.32],Mg:[0x70b66c,.26],Ca:[0x72a966,.29],Fe:[0xb87844,.24],Cu:[0xc77a43,.23],Ag:[0xa9b8c6,.25],Br:[0x963e38,.26],I:[0x784290,.29]};
export function createAtom({id='atom',element='C',radius,color,position=[0,0,0]}={}){
  const style=ELEMENT_STYLE[element]||[0x8397a5,.23];const g=group(id,'atom');
  sphere(g,positive(radius??style[1],'radius'),solid(color??style[0]));
  g.position.copy(vec(position));g.userData.element=element;return result(g);
}
export function createMolecule({id='molecule',atoms,bonds=[],mode='ball-stick',scale=1}={}){
  positive(scale,'scale');if(!Array.isArray(atoms)||!atoms.length)throw Error('Provide verified atom coordinates');
  const g=group(id,'molecule');const points=atoms.map(a=>vec(a.position));
  atoms.forEach((a,i)=>{const style=ELEMENT_STYLE[a.element]||[0x8397a5,.23];const r=a.radius??style[1];sphere(g,positive(r,'atom radius')*(mode==='space-fill'?1.75:1),solid(a.color??style[0]),...points[i].toArray());});
  if(mode==='ball-stick')for(const bond of bonds){
    const [i,j,order=1]=bond;if(!points[i]||!points[j]||i===j||![1,2,3].includes(order))throw Error('Invalid bond');
    const d=points[j].clone().sub(points[i]).normalize();const axis=Math.abs(d.y)<.9?new T.Vector3(0,1,0):new T.Vector3(1,0,0);const normal=d.clone().cross(axis).normalize();
    for(let k=0;k<order;k++){const shift=normal.clone().multiplyScalar((k-(order-1)/2)*.075);segment(g,points[i].clone().add(shift),points[j].clone().add(shift),.031,metal(0x8e98a0));}
  }else if(mode!=='space-fill')throw Error('Unknown molecule mode');
  g.scale.setScalar(scale);return result(g);
}
function chargeSprite(charge){const canvas=document.createElement('canvas');canvas.width=128;canvas.height=128;const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(64,64,55,0,Math.PI*2);ctx.fill();ctx.fillStyle='#163647';ctx.font='bold 58px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(charge===0?'0':(Math.abs(charge)===1?'':Math.abs(charge))+(charge>0?'+':'−'),64,64);const texture=new T.CanvasTexture(canvas);const s=new T.Sprite(new T.SpriteMaterial({map:texture,depthTest:false}));s.scale.set(.24,.24,1);return s;}
export function createIon({id='ion',element='Na',charge=1,radius,color,showCharge=true}={}){
  if(!Number.isInteger(charge))throw Error('Integer charge required');const a=createAtom({id,element,radius,color});a.object.userData.type='ion';a.object.userData.charge=charge;
  if(showCharge&&typeof document!=='undefined'){const sprite=chargeSprite(charge);sprite.position.set(.23,.24,.1);a.object.add(sprite);}return a;
}
// General crystal builder: pass fractional coordinates of the actual structure, not invented lattice.
export function createLattice({id='lattice',basis,vectors=[[1,0,0],[0,1,0],[0,0,1]],repeat=[2,2,2],showCell=true}={}){
  if(!Array.isArray(basis)||!basis.length)throw Error('Provide verified fractional basis');if(repeat.length!==3||repeat.reduce((a,b)=>a*b,1)*basis.length>5000)throw Error('Too many lattice points');
  repeat.forEach(n=>count(n,'repeat',20));const g=group(id,'lattice'),v=vectors.map(vec);if(v[0].clone().cross(v[1]).dot(v[2])===0)throw Error('Degenerate cell');
  const styles=new Map();for(let i=0;i<repeat[0];i++)for(let j=0;j<repeat[1];j++)for(let k=0;k<repeat[2];k++)for(const b of basis){
    const p=vec(b.fractional),style=ELEMENT_STYLE[b.element]||[0x8397a5,.23],r=b.radius??style[1],color=b.color??style[0],key=r+':'+color;
    if(!styles.has(key))styles.set(key,{r,color,positions:[]});
    styles.get(key).positions.push(v[0].clone().multiplyScalar(p.x+i).addScaledVector(v[1],p.y+j).addScaledVector(v[2],p.z+k));
  }
  for(const {r,color,positions} of styles.values()){const im=new T.InstancedMesh(new T.SphereGeometry(positive(r,'radius'),16,12),solid(color),positions.length),m=new T.Matrix4();positions.forEach((p,i)=>im.setMatrixAt(i,m.makeTranslation(p.x,p.y,p.z)));im.instanceMatrix.needsUpdate=true;g.add(im);}
  if(showCell){const points=[];for(let mask=0;mask<8;mask++)for(let bit=0;bit<3;bit++)if(!(mask&(1<<bit))){const pos=n=>v.reduce((s,a,i)=>s.addScaledVector(a,(n>>i)&1),new T.Vector3());points.push(pos(mask),pos(mask|(1<<bit)));}g.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(points),new T.LineBasicMaterial({color:0x657c88})));}
  return result(g);
}
export function createElectronCloud({id='electron-cloud',shape='s',radius=.5,color=0x6f93d7}={}){
  positive(radius,'radius');const g=group(id,'electron-cloud'),m=new T.MeshStandardMaterial({color,transparent:true,opacity:.30,depthWrite:false});
  // Stylized shape only, not a probability-density calculation or exact orbital surface.
  if(shape==='s')sphere(g,radius,m);else if(['px','py','pz'].includes(shape)){
    const ix={px:0,py:1,pz:2}[shape];for(const sign of [-1,1]){const p=[0,0,0];p[ix]=sign*radius*.65;const a=sphere(g,radius,m,...p);a.scale.set(.55,.55,.55);a.scale.setComponent(ix,.95);}
  }else throw Error('Only s and p schematic clouds provided');return result(g);
}
