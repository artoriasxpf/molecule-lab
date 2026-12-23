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
assert.equal(count,50);console.log('PASS:',processes.length,'themes,',count,'stages,',edges,'connections, graph reachability and search.');
