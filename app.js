/* No framework, network calls, or runtime dependencies. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const molecules = window.MOLECULES || [];
  const featured=['乙醇','苯','甲烷','乙烯','乙酸','葡萄糖'];
  molecules.sort((a,b)=>(featured.includes(a.name)?featured.indexOf(a.name):99)-(featured.includes(b.name)?featured.indexOf(b.name):99));
  const categories = ['全部','烷烃','烯烃','炔烃','卤代烃','苯环','醇','醛','酸','酯','酰胺','糖类','蛋白质','油脂'];
  const elements = {
    C:{color:'#72968e',name:'碳',mass:12.011,radius:1.70},
    H:{color:'#e4ede2',name:'氢',mass:1.008,radius:1.20},
    O:{color:'#f07869',name:'氧',mass:15.999,radius:1.52},
    N:{color:'#83aaf4',name:'氮',mass:14.007,radius:1.55},
    Cl:{color:'#a4cd78',name:'氯',mass:35.45,radius:1.75},
    Br:{color:'#b87b56',name:'溴',mass:79.904,radius:1.85},
    S:{color:'#e6cc6b',name:'硫',mass:32.06,radius:1.80},
  };
  const aliases = {'酒精':'乙醇','c2h5oh':'乙醇','ch3ch(oh)ch3':'2-丙醇','醋酸':'乙酸','蚁酸':'甲酸','丙三醇':'甘油','异丙醇':'2-丙醇','氯仿':'三氯甲烷','蛋白质':'胰岛素','油脂':'三油酸甘油酯','丁烷':'正丁烷','戊烷':'正戊烷','己烷':'正己烷'};
  const escape = text => String(text).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const formulaHTML = formula => escape(formula).replace(/(\d+)/g,'<sub>$1</sub>');
  const normalize = text => text.normalize('NFKC').replace(/[₀-₉]/g,c=>'0123456789'['₀₁₂₃₄₅₆₇₈₉'.indexOf(c)]).replace(/\s/g,'').replace(/≡/g,'#').replace(/[—−–]/g,'-').toLowerCase();
  let selected = molecules.find(m=>m.name==='乙醇') || molecules[0];
  let category='全部', style='ball', showH=true, showLabels=false, auto=false;
  let yaw=-.32, pitch=.28, zoom=1, dirty=true, lastTime=0, modelRadius=3, coords=[];
  let width=0,height=0,dpr=1;
  const canvas=$('molecule-canvas'), ctx=canvas.getContext('2d');
  const viewer=$('viewer');
  const pointers = new Map();
  let pinchDistance=0;

  function renderFilters(){
    $('filters').replaceChildren(...categories.map(cat=>{
      const button=document.createElement('button');
      button.type='button';button.className='filter'+(cat===category?' active':'');
      button.textContent=cat;button.setAttribute('aria-pressed',String(cat===category));
      button.onclick=()=>{category=cat;renderFilters();renderList(false);};
      return button;
    }));
  }
  function search(text){
    let q=normalize(text);
    q=normalize(aliases[q]||aliases[text.trim()]||q);
    if(!q) return molecules;
    const exact=molecules.filter(m=>[m.name,m.english,m.formula,m.condensed,m.id].some(v=>normalize(v)===q));
    if(exact.length) return exact;
    return molecules.filter(m=>[m.name,m.english,m.condensed].some(v=>normalize(v).includes(q)));
  }
  function renderList(selectFirst=false){
    const query=$('query').value;
    const matches=search(query).filter(m=>category==='全部'||m.category===category);
    $('result-count').textContent=matches.length+' 个';
    $('list-label').textContent=query.trim()?'搜索结果':category==='全部'?'全部分子':category+' · 分子';
    $('search-status').textContent=query.trim() && matches.length>1 && new Set(matches.map(m=>m.formula)).size===1?'发现相同分子式的不同结构，请选择具体异构体。':'';
    if(selectFirst && matches.length) select(matches[0],false);
    $('molecule-list').replaceChildren(...matches.map(m=>{
      const button=document.createElement('button');
      button.className='molecule-item'+(selected.id===m.id?' selected':'');
      button.setAttribute('aria-pressed',String(selected.id===m.id));
      button.innerHTML=`<span class="mol-icon" aria-hidden="true">⌬</span><span class="mol-item-text"><strong>${escape(m.name)}</strong><small>${formulaHTML(m.formula)}</small></span>${selected.id===m.id?'<span class="arrow" aria-hidden="true">↗</span>':''}`;
      button.onclick=()=>select(m);
      return button;
    }));
    if(!matches.length){
      const empty=document.createElement('div');empty.className='empty-state';
      empty.innerHTML='<b>还没找到这个分子</b>试试常见名称或结构简式。<br>当前资料库只支持已收录的结构。<br><button type="button">清除搜索与筛选</button>';
      empty.querySelector('button').onclick=()=>{$('query').value='';category='全部';renderFilters();renderList();};
      $('molecule-list').append(empty);
      if(selectFirst) toast('没有匹配结构，保留当前模型。');
    }
  }
  function select(m,refresh=true){
    selected=m;
    $('viewer-name').textContent=m.name;
    $('category-badge').textContent=m.category;
    $('detail-name').textContent=m.name;
    $('english-name').textContent=m.english;
    $('formula').innerHTML=formulaHTML(m.formula);
    $('note').textContent=m.note;
    $('condensed').textContent=m.condensed;
    $('source-type').textContent=m.protein?'/ RCSB PDB · 4INS':m.generated?'/ PUBCHEM + RDKIT':'/ PUBCHEM 3D';
    $('source-link').href=m.source;
    $('source-link').textContent=m.protein?'查看 PDB 晶体结构 ↗':'查看 PubChem 结构来源 ↗';
    let mass=0;
    if(m.protein){
      for(const hit of m.formula.matchAll(/([A-Z][a-z]?)(\d*)/g))mass+=(elements[hit[1]]?.mass||0)*(Number(hit[2])||1);
    }else mass=m.atoms.reduce((sum,a)=>sum+(elements[a[0]]?.mass||0),0);
    $('weight').textContent=mass.toFixed(2);
    const symbols=[...new Set(m.atoms.map(a=>a[0]))].sort((a,b)=>['C','H','O','N','Cl','Br','S'].indexOf(a)-['C','H','O','N','Cl','Br','S'].indexOf(b));
    $('legend').innerHTML='<span class="legend-label">元素图例</span>'+symbols.map(e=>`<span class="legend-item"><i style="background:${elements[e]?.color||'#aaa'}"></i>${escape(e)} <span>${escape(elements[e]?.name||e)}</span></span>`).join('');
    canvas.setAttribute('aria-label',`${m.name}，${m.formula} 的三维结构。拖动旋转、滚轮缩放，方向键旋转。`);
    const center=[1,2,3].map(k=>m.atoms.reduce((s,a)=>s+a[k],0)/m.atoms.length);
    coords=m.atoms.map(a=>({e:a[0],x:a[1]-center[0],y:a[2]-center[1],z:a[3]-center[2]}));
    modelRadius=Math.max(...coords.map(a=>Math.hypot(a.x,a.y,a.z)+(elements[a.e]?.radius||1.7)*.6));
    updateCounts();reset();
    if(refresh)renderList();
  }
  function updateCounts(){
    $('atom-count').textContent=selected.atoms.filter(a=>showH||a[0]!=='H').length;
    $('bond-count').textContent=selected.bonds.filter(b=>showH||(selected.atoms[b[0]][0]!=='H'&&selected.atoms[b[1]][0]!=='H')).length;
    $('hydrogens').disabled=!!selected.protein;
    $('hydrogens').checked=!selected.protein&&showH;
    $('hydrogens').parentElement.title=selected.protein?'该晶体结构未包含氢原子':'显示或隐藏氢原子';
  }
  function reset(){yaw=-.32;pitch=.28;zoom=1;dirty=true;}
  function resize(){
    const rect=canvas.getBoundingClientRect();
    width=rect.width;height=rect.height;dpr=Math.min(window.devicePixelRatio||1,2);
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);dirty=true;
  }
  function shade(hex,factor){
    const n=parseInt(hex.slice(1),16);
    return `rgb(${[n>>16,(n>>8)&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(v*factor)))).join(',')})`;
  }
  function draw(){
    if(!width||!height||!selected)return;
    ctx.clearRect(0,0,width,height);
    const background=ctx.createRadialGradient(width*.5,height*.48,0,width*.5,height*.5,Math.max(width,height)*.6);
    background.addColorStop(0,'#293d40');background.addColorStop(1,'#142127');
    ctx.fillStyle=background;ctx.fillRect(0,0,width,height);
    const scale=Math.min(width*.39,height*.38)/Math.max(modelRadius,1)*zoom;
    const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
    const distance=Math.max(12,modelRadius*8);
    const atoms=coords.map((a,i)=>{
      const x=a.x*cy+a.z*sy,z=-a.x*sy+a.z*cy;
      const y=a.y*cp-z*sp, zz=a.y*sp+z*cp;
      const perspective=distance/(distance-zz);
      const el=elements[a.e]||elements.C;
      let radius=style==='space'?el.radius:style==='stick'?.13:(a.e==='H'?.245:.44);
      return {i,e:a.e,x:width*.5+x*scale*perspective,y:height*.51-y*scale*perspective,z:zz,r:Math.max(style==='stick'?1:2,radius*scale*perspective),color:el.color,perspective};
    });
    const shapes=[];
    if(style!=='space') for(const [ai,bi,order] of selected.bonds){
      const a=atoms[ai],b=atoms[bi];
      if(!showH&&(a.e==='H'||b.e==='H'))continue;
      const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy)||1;
      const separation=Math.max(2.5,scale*.14);
      const offsets=order===2?[-.5,.5]:order===3?[-1,0,1]:[0];
      for(const offset of offsets){
        const ox=-dy/len*separation*offset,oy=dx/len*separation*offset;
        const segments=6;
        for(let s=0;s<segments;s++){
          const t=s/segments,u=(s+1)/segments;
          shapes.push({type:'bond',z:a.z+(b.z-a.z)*((t+u)/2),x1:a.x+dx*t+ox,y1:a.y+dy*t+oy,x2:a.x+dx*u+ox,y2:a.y+dy*u+oy,color:s<segments/2?a.color:b.color,lineWidth:Math.max(1.4,Math.min(13,scale*(style==='stick'?.15:.13)*(a.perspective+b.perspective)/2))});
        }
      }
    }
    for(const a of atoms)if(showH||a.e!=='H')shapes.push({...a,type:'atom'});
    shapes.sort((a,b)=>a.z-b.z);
    ctx.lineCap='butt';
    for(const shape of shapes){
      if(shape.type==='bond'){
        ctx.beginPath();ctx.moveTo(shape.x1,shape.y1);ctx.lineTo(shape.x2,shape.y2);
        ctx.lineWidth=shape.lineWidth;ctx.strokeStyle=shade(shape.color,.70);ctx.stroke();
        ctx.lineWidth=shape.lineWidth*.38;ctx.strokeStyle=shade(shape.color,1.04);ctx.stroke();
      }else{
        const {x,y,r,color,e}=shape;
        const gradient=ctx.createRadialGradient(x-r*.32,y-r*.4,r*.05,x,y,r);
        gradient.addColorStop(0,shade(color,1.3));gradient.addColorStop(.32,color);gradient.addColorStop(.8,shade(color,.73));gradient.addColorStop(1,shade(color,.40));
        ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=gradient;ctx.fill();
        if(showLabels&&r>3){
          ctx.font=`600 ${Math.max(9,Math.min(19,r*.85))}px system-ui`;
          ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=e==='H'?'#435349':'#f9fff5';
          ctx.shadowColor='#10231a';ctx.shadowBlur=2;ctx.fillText(e,x,y+.5);ctx.shadowBlur=0;
        }
      }
    }
    dirty=false;
  }
  function tick(time){
    if(auto&&!document.hidden&&pointers.size===0){yaw+=Math.min(time-lastTime,50)*.00024;dirty=true;}
    lastTime=time;if(dirty)draw();requestAnimationFrame(tick);
  }
  function toast(message){$('toast').textContent=message;$('toast').classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('toast').classList.remove('show'),3200);}
  $('search-form').onsubmit=event=>{event.preventDefault();renderList(true);};
  $('query').addEventListener('input',()=>renderList());
  $('query').addEventListener('keydown',event=>{if(event.key==='Escape'){$('query').value='';renderList();}});
  document.querySelectorAll('[data-style]').forEach(button=>button.onclick=()=>{
    style=button.dataset.style;
    document.querySelectorAll('[data-style]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});dirty=true;
  });
  $('hydrogens').onchange=event=>{showH=event.target.checked;updateCounts();dirty=true;};
  $('labels').onchange=event=>{showLabels=event.target.checked;dirty=true;};
  $('rotate').onclick=()=>{auto=!auto;$('rotate').setAttribute('aria-pressed',String(auto));$('rotate').innerHTML=auto?'Ⅱ <span>暂停旋转</span>':'▷ <span>自动旋转</span>';};
  $('reset').onclick=reset;
  canvas.addEventListener('dblclick',reset);
  canvas.addEventListener('wheel',event=>{event.preventDefault();zoom=Math.max(.35,Math.min(3.5,zoom*Math.exp(-event.deltaY*.001)));dirty=true;},{passive:false});
  canvas.addEventListener('pointerdown',event=>{canvas.setPointerCapture(event.pointerId);pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});pinchDistance=0;});
  canvas.addEventListener('pointermove',event=>{
    if(!pointers.has(event.pointerId))return;
    const previous=pointers.get(event.pointerId);
    pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
    if(pointers.size===1){yaw+=(event.clientX-previous.x)*.009;pitch+=(event.clientY-previous.y)*.009;}
    else if(pointers.size===2){
      const [a,b]=[...pointers.values()],distance=Math.hypot(a.x-b.x,a.y-b.y);
      if(pinchDistance>0)zoom=Math.max(.35,Math.min(3.5,zoom*distance/pinchDistance));
      pinchDistance=distance;
    }
    dirty=true;
  });
  for(const name of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(name,event=>{pointers.delete(event.pointerId);pinchDistance=0;});
  canvas.addEventListener('keydown',event=>{
    const key=event.key;
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','=','-','0'].includes(key))return;
    event.preventDefault();
    if(key==='ArrowLeft')yaw-=.12;if(key==='ArrowRight')yaw+=.12;if(key==='ArrowUp')pitch-=.12;if(key==='ArrowDown')pitch+=.12;
    if(key==='+'||key==='=')zoom=Math.min(3.5,zoom*1.1);if(key==='-')zoom=Math.max(.35,zoom/1.1);if(key==='0')reset();dirty=true;
  });
  $('fullscreen').onclick=async()=>{
    try{
      if(document.fullscreenElement)await document.exitFullscreen();
      else if(viewer.requestFullscreen)await viewer.requestFullscreen();
      else toast('当前浏览器不支持全屏，请使用浏览器全屏功能。');
    }catch{toast('全屏未开启，可继续在窗口中拖动模型。');}
  };
  document.addEventListener('fullscreenchange',resize);
  $('snapshot').onclick=()=>{
    draw();
    const output=document.createElement('canvas');output.width=canvas.width;output.height=canvas.height;
    const out=output.getContext('2d');out.drawImage(canvas,0,0);out.scale(dpr,dpr);
    out.fillStyle='#d8e9d7';out.font='500 19px system-ui';out.fillText(selected.name+' · '+selected.formula,24,35);
    out.fillStyle='#a4bba9';out.font='11px system-ui';out.fillText('MOL / 分子实验室 · '+(selected.protein?'RCSB PDB 4INS':'PubChem CID '+selected.cid+(selected.generated?' + RDKit 3D':'')),24,height-22);
    output.toBlob(blob=>{if(!blob){toast('图片导出失败，请重试。');return;}const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=selected.name+'-3D.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),10000);toast('已导出当前视角的模型图片。');},'image/png');
  };
  $('help-open').onclick=()=>$('help-dialog').showModal();
  $('help-close').onclick=$('help-done').onclick=()=>$('help-dialog').close();
  $('help-dialog').addEventListener('click',event=>{if(event.target===$('help-dialog')){const r=event.target.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)event.target.close();}});
  if(!molecules.length){$('search-status').textContent='结构数据未加载，请确认 molecules.js 文件完整。';return;}
  $('library-total').textContent=molecules.length+' STRUCTURES';$('help-total').textContent=molecules.length;
  renderFilters();select(selected);new ResizeObserver(resize).observe(viewer);resize();requestAnimationFrame(tick);
})();
