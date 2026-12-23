// Run in an environment with three installed: node scripts/test_models.mjs
import assert from 'node:assert/strict';
import * as THREE from 'three';
import * as M from '../src/models/index.mjs';
const examples={
 createMolecule:{atoms:[{element:'O',position:[0,0,0]},{element:'H',position:[.6,.45,0]},{element:'H',position:[-.6,.45,0]}],bonds:[[0,1],[0,2]]},
 createLattice:{basis:[{element:'Na',fractional:[0,0,0]},{element:'Cl',fractional:[.5,.5,.5]}]},
 createFlowParticles:{points:[[0,0,0],[1,1,0],[2,0,0]]},
 createWire:{points:[[0,0,0],[1,1,0],[2,0,0]]}
};
let count=0;
for(const [name,create] of Object.entries(M).filter(([k])=>k.startsWith('create'))){
 const a=create(examples[name]||{});
 if(name==='createColorTransition'){assert(a.color(.5).isColor);const mat=new THREE.MeshStandardMaterial();a.apply(mat,1);mat.dispose();count++;continue;}
 assert(a.object.isObject3D,name);
 let meshes=0;
 a.object.traverse(o=>{if(o.isMesh){meshes++;assert(o.geometry.attributes.position.count>0,name);assert(o.geometry.attributes.position.array.every(Number.isFinite),name);}});
 assert(meshes>0,name);
 a.object.position.set(1,2,3);
 for(const [p,port] of Object.entries(a.ports||{})){const w=M.worldPort(a,p);assert(w.position.equals(port.position.clone().add(a.object.position)),name+':'+p);assert(Math.abs(w.direction.length()-1)<1e-6);}
 for(const method of ['setLevel','setGasFraction','setCoolant','setValve','setOpen'])if(a[method]){a[method](0);a[method](.7);a[method](1);}
 if(a.setCutaway){a.setCutaway(true);a.setCutaway(false);}
 if(a.setActive){a.setActive(true);a.setActive(false);}
 if(a.setRotation)a.setRotation(.76);
 if(a.setClampHeight)a.setClampHeight(1.2);
 if(a.update){a.update({time:0,intensity:0,amount:0,remaining:0});a.update({time:1,intensity:1,amount:1,settled:.5,remaining:1,spread:.7});a.object.traverse(o=>{if(o.isInstancedMesh)assert(o.instanceMatrix.array.every(Number.isFinite),name);});}
 M.disposeAsset(a);count++;
}
assert.equal(count,40);console.log('PASS:',count,'components; geometry, updates, ports and disposal.');
