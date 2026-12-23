import * as THREE from 'three';
import {createView,conduit} from './scene.mjs';
import * as M from './models/index.mjs';
import {processes,processKinds,findProcesses} from './data/processes.mjs';
const $=s=>document.getElementById(s);
const colors={main:0x258da6,branch:0xbf8843,recycle:0x8864ba,solid:0x87949c};
const typeNames={main:'主物流',branch:'分支',recycle:'循环',solid:'固体转移'};
let topic=processes[0],active=0,progress=0,running=false,speed=1,cutaway=false,focused=false,view,root,assets=new Map(),links=[],halos=[],clock=0,last=0,flight;
function text(id,value){$(id).textContent=value;}
function el(tag,value,cls){const e=document.createElement(tag);if(value!==undefined)e.textContent=value;if(cls)e.className=cls;return e;}
function label(text){const canvas=document.createElement('canvas');canvas.width=480;canvas.height=96;const ctx=canvas.getContext('2d');ctx.fillStyle='#f8fcfd';ctx.beginPath();ctx.roundRect(2,2,476,92,15);ctx.fill();ctx.strokeStyle='#a7c2c9';ctx.lineWidth=3;ctx.stroke();ctx.font='bold 39px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#284c5c';ctx.fillText(text,240,48,455);const map=new THREE.CanvasTexture(canvas),obj=new THREE.Sprite(new THREE.SpriteMaterial({map,depthTest:false}));obj.scale.set(2.55,.51,1);return obj;}
const constructors={
 tank:o=>M.createStorageTank({...o,radius:.56,height:1.57,level:.63,cutaway:false}),
 reactor:o=>M.createReactorTower({...o,radius:.55,height:2.35,cutaway:false}),
 column:o=>M.createColumn({...o,height:2.6,cutaway:false}),
 fractionator:o=>M.createColumn({...o,height:2.9,fractionator:true,cutaway:false}),
 separator:o=>M.createSeparator({...o,radius:.47,length:1.9,cutaway:false}),
 clarifier:o=>M.createClarifier(o),
 furnace:o=>M.createFurnace(o),
 smelter:o=>M.createIndustrialCell(o),
 membrane:o=>M.createIndustrialCell({...o,membrane:true}),
 solid:o=>M.createSolidUnit(o),
 compressor:o=>M.createCompressor({...o,length:1.4,cutaway:false})
};
function makePositions(p){ // Layer stages using the directed acyclic main flow, not the recycle edge.
 const levels=new Map(p.stages.map(s=>[s.id,0]));
 for(let i=0;i<p.stages.length;i++)for(const e of p.edges)if(e.type!=='recycle')levels.set(e.to,Math.max(levels.get(e.to),levels.get(e.from)+1));
 const max=Math.max(...levels.values()),rows=new Map();for(const s of p.stages){const l=levels.get(s.id);if(!rows.has(l))rows.set(l,[]);rows.get(l).push(s.id);}
 const pos=new Map();for(const [l,ids] of rows){ids.forEach((id,i)=>pos.set(id,new THREE.Vector3((l-max/2)*2.8,0,(i-(ids.length-1)/2)*2.8)));}
 return pos;
}
function setViewButtons(){for(const [id,on] of [['overview',!focused],['focus',focused],['cutaway',cutaway]]){$(id).classList.toggle('active',on);$(id).setAttribute('aria-pressed',String(on));}}
function camera(animate=true){if(!view||!root)return;const target=focused?assets.get(topic.stages[active].id).object.position.clone().add(new THREE.Vector3(0,.9,0)):new THREE.Vector3(0,.9,0);
 const extent=Math.max(7,...[...assets.values()].map(a=>Math.abs(a.object.position.x)*2+2.6));
 const aspect=view.camera.aspect||1,scale=focused?1:Math.max(1,extent/11,1.6/aspect*extent/11);
 const dest=target.clone().add(focused?new THREE.Vector3(3.4,2.6,4.1):new THREE.Vector3(3.9*scale,5.3*scale,8.7*scale));
 if(!animate){view.controls.target.copy(target);view.camera.position.copy(dest);view.controls.update();flight=null;}else flight={from:view.camera.position.clone(),to:dest,ta:view.controls.target.clone(),tb:target,start:performance.now()};
}
function portWorld(a,style){const k=style==='in'?['inlet','feed','tubeIn','top','fill']:['outlet','product','liquid','gas','tubeOut','top'];
 for(const name of k)if(a.ports?.[name])return M.worldPort(a,name).position;
 return a.object.position.clone().add(new THREE.Vector3(style==='in'?-.77:.77,.48,0));
}
function rebuildScene(){
 if(!view)return;
 if(root)M.disposeAsset({object:root});
 root=new THREE.Group();view.scene.add(root);assets=new Map();links=[];halos=[];const positions=makePositions(topic);
 const floor=new THREE.Mesh(new THREE.PlaneGeometry(19,12),new THREE.MeshStandardMaterial({color:0xdce7e9,roughness:.94}));floor.rotation.x=-Math.PI/2;floor.position.y=-.11;root.add(floor);
 const grid=new THREE.GridHelper(18,18,0xbfcfd4,0xc9d9dc);grid.position.y=-.10;root.add(grid);
 topic.stages.forEach((s,i)=>{
   const asset=constructors[s.kind]({id:s.id});asset.object.position.copy(positions.get(s.id));root.add(asset.object);assets.set(s.id,asset);
   const plate=new THREE.Mesh(new THREE.BoxGeometry(2.02,.08,1.7),new THREE.MeshStandardMaterial({color:0xc1d0d4,roughness:.8}));plate.position.copy(asset.object.position);plate.position.y=-.04;root.add(plate);
   const halo=new THREE.Mesh(new THREE.RingGeometry(.97,1.08,64),new THREE.MeshBasicMaterial({color:0x1f9d9b,transparent:true,opacity:.9,side:THREE.DoubleSide}));halo.rotation.x=-Math.PI/2;halo.position.copy(asset.object.position);halo.position.y=.015;root.add(halo);halos.push(halo);
   const t=label((i+1)+' · '+s.title);t.position.copy(asset.object.position);t.position.y=new THREE.Box3().setFromObject(asset.object).max.y+.3;t.userData.pickId=s.id;root.add(t);
   asset.setCutaway?.(cutaway);
 });
 topic.edges.forEach((e,i)=>{
   const A=portWorld(assets.get(e.from),'out'),B=portWorld(assets.get(e.to),'in'),p1=positions.get(e.from),p2=positions.get(e.to),recycle=e.type==='recycle';
   const a=A.toArray(),b=B.toArray(),mid=(A.x+B.x)/2,route=recycle?Math.min(p1.z,p2.z)-2.0:Math.min(p1.z,p2.z)-.8;
   const points=[a,[a[0]+.16,a[1],a[2]],[a[0]+.2,.48,route],[mid,.48,route],[b[0]-.2,.48,route],[b[0]-.16,b[1],b[2]],b];
   const c=conduit(points,.045,colors[e.type]||colors.main);const pipe=c.mesh;pipe.material.transparent=true;pipe.material.opacity=.67;root.add(pipe);
   const flow=M.createFlowParticles({curve:c.curve,count:20,radius:.055,color:colors[e.type]||colors.main});root.add(flow.object);
   const pos=c.curve.getPointAt(.53),dir=c.curve.getTangentAt(.53).normalize();const arrow=new THREE.ArrowHelper(dir,pos,.38,colors[e.type],.14,.10);root.add(arrow);links.push({e,pipe,flow,arrow});
 });
 camera(false);refreshVisual();
}
function refreshVisual(){if(!view)return;const id=topic.stages[active].id;
 halos.forEach((h,i)=>h.visible=i===active);
 links.forEach(({e,flow,pipe,arrow})=>{const related=e.from===id||e.to===id;pipe.material.opacity=related?.98:.38;arrow.visible=related;flow.update({phase:clock*.25,intensity:related?.95:.12});});
}
function renderThemeList(matches){const list=$('processList');list.replaceChildren();matches.forEach(p=>{const b=el('button',undefined,'reaction-item');b.dataset.id=p.id;b.setAttribute('aria-current',String(p.id===topic.id));b.append(el('b',p.name),el('small',p.category+' · '+p.stages.length+' 个阶段'));b.onclick=()=>choose(p,matches);list.append(b);});if(!matches.length)list.append(el('p','没有匹配的工业主题，请尝试产品名称。'));}
function renderStageList(){const target=$('stages');target.replaceChildren();topic.stages.forEach((s,i)=>{const b=el('button',undefined,'stage-button');b.dataset.stage=s.id;b.setAttribute('aria-current',String(i===active));b.append(el('span',String(i+1).padStart(2,'0'),'num'),el('strong',s.title),el('small',processKinds[s.kind]));b.onclick=()=>jump(i);target.append(b);});
 const routes=$('connections');routes.replaceChildren();for(const e of topic.edges){const row=el('div',undefined,'connection'+(e.from===topic.stages[active].id||e.to===topic.stages[active].id?' active':''));const a=topic.stages.find(s=>s.id===e.from),b=topic.stages.find(s=>s.id===e.to);row.append(el('span',a.title),el('span',e.label+' · '+typeNames[e.type]+' →'),el('span',b.title));routes.append(row);}
}
function renderDetail(){const s=topic.stages[active];text('stageIndex','阶段 '+(active+1)+' / '+topic.stages.length);text('stageTitle',s.title);text('stageEquipment',processKinds[s.kind]+' · 教学几何示意');text('input',s.input);text('output',s.output);text('principle',s.principle);text('equation',s.equation);$('equation').hidden=!s.equation;
 $('reactionLink').hidden=!s.reactionId;$('reactionLink').href='./index.html?reaction='+encodeURIComponent(s.reactionId||'');
 $('prev').disabled=active===0;$('next').disabled=active===topic.stages.length-1;
 text('stageCount',topic.stages.length+' 个教学阶段');renderStageList();if(focused)camera();refreshVisual();}
function choose(p,matches=processes){if(p.id==='bromine'){location.assign('./bromine.html');return;}topic=p;active=0;progress=0;running=false;clock=0;focused=false;cutaway=false;$('progress').value=0;text('progressValue','0%');text('play','▶ 自动导览');
 text('title',p.name);text('category',p.category);text('summary',p.summary);text('question',p.question);text('source',p.source.title);$('source').href=p.source.url;renderThemeList(matches);setViewButtons();rebuildScene();renderDetail();history.replaceState(null,'','?theme='+encodeURIComponent(p.id));}
function setProgress(p){progress=Math.max(0,Math.min(100,p));$('progress').value=progress;text('progressValue',Math.round(progress)+'%');const i=Math.min(topic.stages.length-1,Math.floor(progress/100*topic.stages.length));if(i!==active){active=i;renderDetail();}refreshVisual();}
function pause(){running=false;text('play','▶ 自动导览');}
function jump(i){pause();setProgress(i/topic.stages.length*100+.01);}
try{view=createView($('viewport'),id=>{const i=topic.stages.findIndex(s=>s.id===id);if(i>=0)jump(i);});}catch(e){$('fallback').hidden=false;console.warn('WebGL unavailable',e);}
$('overview').onclick=()=>{focused=false;setViewButtons();camera();};$('focus').onclick=()=>{focused=true;setViewButtons();camera();};$('camera').onclick=()=>camera();$('cutaway').onclick=()=>{cutaway=!cutaway;setViewButtons();for(const a of assets.values())a.setCutaway?.(cutaway);};
$('prev').onclick=()=>jump(Math.max(0,active-1));$('next').onclick=()=>jump(Math.min(topic.stages.length-1,active+1));$('reset').onclick=()=>{pause();clock=0;setProgress(0);};$('progress').oninput=e=>{pause();clock=+e.target.value/10;setProgress(+e.target.value);};
$('play').onclick=()=>{if(running){pause();return;}if(progress>=100)setProgress(0);running=true;text('play','Ⅱ 暂停导览');};$('speed').oninput=e=>{speed=+e.target.value;text('speedValue',speed.toFixed(2)+'×');};
function search(select=false){const matches=findProcesses($('query').value);text('searchStatus',matches.length?'匹配 '+matches.length+' 个主题':'未收录该主题');renderThemeList(matches);if(select&&matches.length)choose(matches[0],matches);}
$('query').addEventListener('input',()=>search());$('searchForm').onsubmit=e=>{e.preventDefault();search(true);};
text('total',processes.length+' 个');const initial=processes.find(p=>p.id===new URLSearchParams(location.search).get('theme'))||processes[0];choose(initial);
function frame(t){const dt=last?Math.min(.1,(t-last)/1000):0;last=t;
 if(running){clock+=dt*speed;setProgress(progress+dt*speed*100/(topic.stages.length*3.8));if(progress>=100)pause();}
 if(flight&&view){const f=Math.min(1,(t-flight.start)/500),x=f*f*(3-2*f);view.camera.position.lerpVectors(flight.from,flight.to,x);view.controls.target.lerpVectors(flight.ta,flight.tb,x);if(f>=1)flight=null;}
 view?.render();requestAnimationFrame(frame);}requestAnimationFrame(frame);
