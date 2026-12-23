import {lessons,stops} from './data/bromine.mjs';
import {processes} from './data/processes.mjs';
import {createPlant} from './bromine-scene.mjs';
const $=id=>document.getElementById(id);
const make=(tag,cls,text='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=text;return e;};
const pressed=(id,on)=>$(id).setAttribute('aria-pressed',on);
const icons={prev:'◀',next:'▶',reset:'↺',full:'⛶',tags:'Aa'};
for(const [id,icon] of Object.entries(icons))$(id).textContent=icon;
for(const p of processes)$('topics').add(new Option(p.name,p.id));
$('topics').value='bromine';
$('topics').onchange=()=>{location.assign('./process.html?theme='+encodeURIComponent($('topics').value));};
addEventListener('pageshow',()=>$('topics').value='bromine');
let plant,index=-1,value=0,running=false,last=0;
const captions=['H⁺ · pH ≈ 3.5','Cl₂ · Br⁻ → Br₂','Br₂(aq) → Br₂(g)','Br₂ → Br⁻','Cl₂ · Br⁻ → Br₂','Br₂(g) → Br₂(l)','液溴 · Br₂(l)'];
const accents=['#006cb9','#b55409','#00796d','#7040b9','#bb4a0a','#006b9b','#9c2b24'];
const pins=stops.map((stop,i)=>{
 const b=make('button','pin',stop.name);
 b.style.setProperty('--accent',accents[i]);b.append(make('small','',captions[i]));
 b.onclick=()=>go(i);b.title=stop.formula;$('pins').append(b);return b;
});
const first=lessons.map((_,s)=>stops.findIndex(a=>a.stage===s));
const cards=lessons.map((l,s)=>{
 const card=make('article','chapter');card.style.setProperty('--accent',l.color);
 function button(cls,i,...children){
  const b=make('button',cls);b.append(...children);b.onclick=()=>go(i);b.dataset.stop=i;card.append(b);return b;
 }
 const i=first[s];
 button('cardtop',i,make('span','',s+1),l.title);
 if(s===0){
  button('formula',0,stops[0].formula);card.append(make('p','sub','提高 Br⁻ 浓度，无氧化还原反应'));
 }else if(s===1){
  button('line',1,make('b','','化学'),'Cl₂ 氧化浓海水中的 Br⁻');
  button('formula',1,l.equation);
 }else if(s===2){
  button('line',2,make('b','','物理'),'空气吹出 · Br₂(aq) → Br₂(g)');
  button('line',3,make('b','','化学'),'SO₂ 吸收，富集 Br⁻');
  button('formula long',3,l.equation);
 }else{
  button('line',4,make('b','','化学'),'Cl₂ 再氧化富集液中的 Br⁻');
  button('formula',4,l.equation);
  button('line',5,make('b','','物理'),'蒸馏、冷凝 → 液溴 Br₂(l)');
 }
 $('chapters').append(card);return card;
});
function show(v){
 value=Math.max(0,Math.min(700,v));$('seek').value=value;
 const i=Math.min(6,Math.floor(value/100));
 if(i===index)return;
 index=i;
 const stop=stops[i];
 $('seek').setAttribute('aria-valuetext', (i+1)+'/7 '+stop.name+' · '+stop.formula);
 $('act').textContent=stop.name;$('kind').textContent=stop.kind;$('why').textContent=stop.description;
 $('kind').style.color=accents[i];$('kind').style.backgroundColor=accents[i]+'16';
 $('position').textContent=(i+1)+' / 7';$('prev').disabled=i===0;$('next').disabled=i===6;
 cards.forEach((c,k)=>c.classList.toggle('on',stop.stage===k));
 for(const b of document.querySelectorAll('.line'))b.setAttribute('aria-current',+b.dataset.stop===Math.min(5,i));
 pins.forEach((b,k)=>b.setAttribute('aria-current',k===i));
 plant?.highlight(i);
}
function play(on){
 running=on;last=performance.now();
 $('play').textContent=on?'Ⅱ':'▶';
 $('play').title=on?'暂停导览':'播放导览';$('play').setAttribute('aria-label',$('play').title);
}
function go(i){play(false);show(100*Math.max(0,Math.min(6,i)));}
function view(near){plant?.focus(near);pressed('near',near);pressed('home',!near);}
$('prev').onclick=()=>go(index-1);$('next').onclick=()=>go(index+1);
$('seek').oninput=e=>{play(false);show(+e.target.value);};
$('play').onclick=()=>{if(value>=700)show(0);play(!running);};
$('home').onclick=()=>view(false);$('near').onclick=()=>view(true);
$('cut').onclick=()=>{const on=$('cut').getAttribute('aria-pressed')!=='true';pressed('cut',on);plant?.cut(on);};
$('tags').onclick=()=>{const hidden=$('pins').hidden=!$('pins').hidden;pressed('tags',!hidden);plant?.refresh();};
$('reset').onclick=()=>{
 go(0);view(innerWidth<=720);$('speed').value='1';
 if($('pins').hidden)$('tags').click();
 if($('cut').getAttribute('aria-pressed')==='true')$('cut').click();
};
$('question').onclick=()=>{play(false);$('explain').showModal();};
$('close').onclick=()=>$('explain').close();
if(!document.fullscreenEnabled)$('full').style.display='none';
$('full').onclick=async()=>{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();};
document.addEventListener('fullscreenchange',()=>{$('full').title=document.fullscreenElement?'退出全屏':'全屏展示';$('full').setAttribute('aria-label',$('full').title);});
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||$('explain').open||['INPUT','SELECT'].includes(e.target.tagName))return;
 if(['1','2','3','4'].includes(e.key))go(first[+e.key-1]);
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(index+(e.key==='ArrowRight'?1:-1));}
 if(e.code==='Space'&&e.target===document.body){e.preventDefault();$('play').click();}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)play(false);});
try{
 plant=createPlant($('plant'),pins,go);
 pressed('home',!plant.near);pressed('near',plant.near);
 document.fonts.ready.then(()=>plant.refresh());
}catch(error){
 console.warn(error);$('pins').hidden=true;document.querySelector('.viewbar').style.display='none';
 $('hint').hidden=false;$('hint').textContent='当前浏览器无法显示 3D。可继续使用下方的分步讲解与反应式。';
}
go(0);
function frame(now){
 if(running&&now-last>=30){
  show(value+Math.max(0,now-last)/65*Number($('speed').value));last=now;
  if(value>=700)play(false);
 }
 plant?.tick(now,value);requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
