import assert from 'node:assert/strict';
import {processes,processKinds,findProcesses} from '../src/data/processes.mjs';
import {catalog} from '../src/data/catalog.mjs';
assert.equal(processes.length,10);assert.equal(new Set(processes.map(x=>x.id)).size,10);
let count=0,edges=0;
for(const p of processes){
 const nodes=new Set(p.stages.map(s=>s.id));
 assert.equal(nodes.size,p.stages.length,p.id);
 assert(p.source.url.startsWith('https://'));
 for(const s of p.stages){assert(processKinds[s.kind]);assert(s.input&&s.output&&s.principle);if(s.reactionId)assert(catalog.some(r=>r.id===s.reactionId));count++;}
 for(const e of p.edges){assert(nodes.has(e.from)&&nodes.has(e.to)&&e.from!==e.to);assert(['main','branch','recycle','solid'].includes(e.type));edges++;}
 const visited=new Set([p.stages[0].id]);for(let i=0;i<nodes.size;i++)for(const e of p.edges)if(e.type!=='recycle'&&visited.has(e.from))visited.add(e.to);assert.equal(visited.size,nodes.size,p.id+' disconnected graph');
 const levels=new Map([...nodes].map(n=>[n,0]));for(let i=0;i<nodes.size;i++)for(const e of p.edges)if(e.type!=='recycle')levels.set(e.to,Math.max(levels.get(e.to),levels.get(e.from)+1));assert(Math.max(...levels.values())<nodes.size,p.id+' cycle outside recycle');
}
assert.equal(findProcesses('Br2')[0].id,'bromine');assert.equal(findProcesses('海水提镁')[0].id,'magnesium');assert.equal(findProcesses('甲醇')[0].id,'methanol');assert.equal(findProcesses('无匹配主题').length,0);
assert.equal(count,49);console.log('PASS:',processes.length,'themes,',count,'stages,',edges,'connections, graph reachability and search.');
import {lessons,stops} from '../src/data/bromine.mjs';
assert.equal(edges,41);
assert.deepEqual(stops.map(s=>s.stage),[0,1,2,2,3,3,3]);
assert.deepEqual(lessons.map(l=>l.equation),['','Cl₂ + 2Br⁻ → Br₂ + 2Cl⁻','Br₂ + SO₂ + 2H₂O → 4H⁺ + 2Br⁻ + SO₄²⁻','Cl₂ + 2Br⁻ → Br₂ + 2Cl⁻']);
assert.match(stops[0].formula,/pH ≈ 3\.5/);
assert.deepEqual(stops.map(s=>s.kind),['条件准备','化学变化','物理变化','化学变化','化学变化','物理变化','物理分离']);
for(const s of stops)if(s.kind==='化学变化')assert.equal(s.formula,lessons[s.stage].equation);
console.log('PASS: bromine lesson, four chapters, seven stops and oxidation/absorption equations.');
