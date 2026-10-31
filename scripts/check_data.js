/* Validate actual downloaded geometry, composition, connectivity and valence. */
const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const path=require('node:path');
const scope={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../molecules.js'),'utf8'),scope);
const molecules=scope.window.MOLECULES;
const expected=['烷烃','烯烃','炔烃','卤代烃','苯环','醇','醛','酸','酯','酰胺','糖类','蛋白质','油脂'];
assert(molecules.length>=53,'Expected at least 53 representative structures');
assert.equal(new Set(molecules.map(m=>m.id)).size,molecules.length,'Duplicate identifier');
for(const category of expected)assert(molecules.some(m=>m.category===category),'Missing category: '+category);
for(const m of molecules){
  assert(m.atoms.length>0,m.name+' has no atoms');
  const counts={},valence=m.atoms.map(()=>0),adj=m.atoms.map(()=>[]),edges=new Set();
  for(const a of m.atoms){assert.equal(a.length,4);assert(a.slice(1).every(Number.isFinite));counts[a[0]]=(counts[a[0]]||0)+1;}
  for(const [a,b,order] of m.bonds){
    assert(Number.isInteger(a)&&Number.isInteger(b)&&a>=0&&b>=0&&a<m.atoms.length&&b<m.atoms.length&&a!==b,m.name+' invalid bond');
    assert([1,2,3].includes(order),m.name+' invalid bond order');
    const key=[a,b].sort((x,y)=>x-y).join(':');assert(!edges.has(key),m.name+' duplicate bond');edges.add(key);
    valence[a]+=order;valence[b]+=order;adj[a].push(b);adj[b].push(a);
    const distance=Math.hypot(...[1,2,3].map(k=>m.atoms[a][k]-m.atoms[b][k]));
    assert(distance>.45&&distance<2.8,m.name+' unusual bond length '+distance);
  }
  const reached=new Set([0]),queue=[0];while(queue.length){for(const n of adj[queue.pop()])if(!reached.has(n)){reached.add(n);queue.push(n);}}
  assert.equal(reached.size,m.atoms.length,m.name+' disconnected molecule');
  if(!m.protein){
    const formula=['C','H',...Object.keys(counts).filter(e=>e!=='C'&&e!=='H').sort()].filter(e=>counts[e]).map(e=>e+(counts[e]>1?counts[e]:'')).join('');
    assert.equal(formula,m.formula,m.name+' formula mismatch');
    m.atoms.forEach((a,i)=>assert.equal(valence[i],({C:4,H:1,N:3,O:2,Cl:1,Br:1})[a[0]],m.name+' invalid valence at '+i));
    // Verify a genuinely non-planar geometry when saturated carbon is present.
    if(m.atoms.some((a,i)=>a[0]==='C'&&adj[i].length===4)){
      assert(new Set(m.atoms.map(a=>a[3].toFixed(3))).size>2,m.name+' unexpectedly flat geometry');
    }
  }else{
    for(const hit of m.formula.matchAll(/([A-Z][a-z]?)(\d*)/g))if(hit[1]!=='H')assert.equal(counts[hit[1]],Number(hit[2])||1,m.name+' protein heavy atom formula mismatch');
  }
}
for(const formula of ['C4H10','C6H12O6','C12H22O11'])assert(molecules.filter(m=>m.formula===formula).length>=2,'Missing isomer alternatives for '+formula);
console.log(`PASS: ${molecules.length} structures, all 13 categories; coordinates, formulas, bond lengths, connectivity, valences and isomer alternatives checked.`);
