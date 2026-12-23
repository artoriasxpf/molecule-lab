// A step is a lesson chapter. A stop is one device/action within the chapter.
const oxidize = 'Cl₂ + 2Br⁻ → Br₂ + 2Cl⁻';
const absorb = 'Br₂ + SO₂ + 2H₂O → 4H⁺ + 2Br⁻ + SO₄²⁻';
export const lessons=[
 {id:'prepare',title:'浓缩、酸化',kind:'tank',input:'含 Br⁻ 的海水',output:'酸化浓海水',color:'#0076c9',
  principle:'浓缩提高 Br⁻ 浓度，加入 H⁺ 调节酸度，抑制游离卤素水解。溴的化合价保持 −1。',equation:'',
  stops:[['浓缩酸化池','条件准备','加入 H⁺，调至 pH ≈ 3.5','海水中的溴以 Br⁻ 为主。浓缩提高其浓度，酸化有助于抑制卤素水解。','Br⁻','Br⁻']]},
 {id:'oxidation',title:'一次氧化',kind:'reactor',input:'酸化浓海水、Cl₂',output:'含 Br₂ 的溶液',color:'#c15c0b',
  principle:'Cl₂ 的氧化性比 Br₂ 强。Br⁻ 失电子形成 Br₂，溴由 −1 价变为 0 价。',equation:oxidize,
  stops:[['氧化槽','化学变化',oxidize,'Cl₂ 把 Br⁻ 氧化为 Br₂。溴由 −1 价升至 0 价，氯由 0 价降至 −1 价。','Br⁻','Br₂(aq)']]},
 {id:'recover',title:'吹出与吸收富集',kind:'column',input:'含 Br₂ 的溶液、空气、SO₂ 和水',output:'富含 Br⁻ 的吸收液',color:'#6b46bf',
  principle:'空气带出挥发性的 Br₂，随后 SO₂ 将其还原为 Br⁻，使溴集中在较少的吸收液中。',equation:absorb,
  stops:[['空气吹出塔','物理变化','Br₂(aq) → Br₂(g)','空气带走挥发出的 Br₂。溴从溶液转入气相，仍为 0 价。','Br₂(aq)','Br₂(g)'],['SO₂ 吸收塔','化学变化',absorb,'SO₂ 将 Br₂ 还原成 Br⁻，自身被氧化为硫酸根。溴集中在体积较小的吸收液中。','Br₂(g)','Br⁻（富集）']]},
 {id:'finish',title:'再氧化与蒸馏冷凝',kind:'separator',input:'富含 Br⁻ 的吸收液、Cl₂',output:'液溴',color:'#ac352b',
  principle:'先将富集的 Br⁻ 再氧化为 Br₂，再利用挥发性差异蒸馏，冷凝、分离得到液溴。',equation:oxidize,
  stops:[['再氧化槽','化学变化',oxidize,'同一氧化反应再次发生。这一次原料来自富集液，Br⁻ 浓度比起始海水更高。','Br⁻（富集）','Br₂(aq)'],['蒸馏冷凝器','物理变化','Br₂(aq) → Br₂(g) → Br₂(l)','利用挥发性差异蒸馏，含溴蒸气在冷凝器中冷却。物态改变，溴仍为 0 价。','Br₂(aq)','Br₂(l)'],['液溴收集器','物理分离','Br₂(l)　液溴','冷凝液经分离得到深红棕色液溴。整个流程先分离、富集溴元素，再回收单质溴。','冷凝液','液溴']]}
];
export const stops=lessons.flatMap((l,stage)=>l.stops.map(([name,kind,formula,description,before,after])=>({name,kind,formula,description,before,after,stage})));
export const bromine={id:'bromine',name:'海水提溴',category:'海洋资源',keywords:['溴','Br2','Br-','卤素','海水','液溴','吹出法'],summary:'从海水中的溴离子到液态单质溴',stages:lessons,edges:lessons.slice(1).map((s,i)=>({from:lessons[i].id,to:s.id,label:lessons[i].output,type:'main'})),question:'为什么需要两次氧化？',source:{title:'爱丁堡大学 · Extracting Bromine from Sea Water',url:'https://4college.ed.ac.uk/as/min/bromine.php'}};
