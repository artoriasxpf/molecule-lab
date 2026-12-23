// Import after installing three in the target project.
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
export function createView(container,onPick=()=>{}){
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
  container.append(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0xeef4f6);
  const camera=new THREE.PerspectiveCamera(43,1,.1,200);camera.position.set(7,5,8);
  const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;
  scene.add(new THREE.HemisphereLight(0xffffff,0x9aa2ad,2));
  const light=new THREE.DirectionalLight(0xffffff,2);light.position.set(5,9,6);scene.add(light);
  const ray=new THREE.Raycaster(), pointer=new THREE.Vector2();
  let start;
  const down=e=>{start=[e.clientX,e.clientY];};
  const pick=e=>{
    if(!start||Math.hypot(e.clientX-start[0],e.clientY-start[1])>5)return;
    const rect=renderer.domElement.getBoundingClientRect();
    pointer.set((e.clientX-rect.left)/rect.width*2-1,1-(e.clientY-rect.top)/rect.height*2);
    ray.setFromCamera(pointer,camera);
    for(const hit of ray.intersectObjects(scene.children,true)){
      let o=hit.object;while(o&&!o.userData.pickId)o=o.parent;
      if(o){onPick(o.userData.pickId,o);break;}
    }
  };
  renderer.domElement.addEventListener('pointerdown',down);renderer.domElement.addEventListener('pointerup',pick);
  const resize=()=>{const w=Math.max(1,container.clientWidth),h=Math.max(1,container.clientHeight);camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);};
  const observer=new ResizeObserver(resize);observer.observe(container);resize();
  return {scene,camera,controls,renderer,render(){controls.update();renderer.render(scene,camera);},
    dispose(){observer.disconnect();controls.dispose();renderer.domElement.removeEventListener('pointerdown',down);renderer.domElement.removeEventListener('pointerup',pick);
      const gs=new Set(),ms=new Set();scene.traverse(o=>{if(o.geometry)gs.add(o.geometry);if(o.material)for(const m of [].concat(o.material))ms.add(m);});
      gs.forEach(g=>g.dispose());ms.forEach(m=>m.dispose());renderer.dispose();renderer.domElement.remove();}
  };
}
export function containerShell(radius,height,color=0x91b4c8){
  return new THREE.Mesh(new THREE.CylinderGeometry(radius,radius,height,48,1,true),
    new THREE.MeshStandardMaterial({color,transparent:true,opacity:.24,side:THREE.DoubleSide,depthWrite:false}));
}
export function conduit(points,radius=.07,color=0x68889a){
  const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));
  return {curve,mesh:new THREE.Mesh(new THREE.TubeGeometry(curve,64,radius,12,false),new THREE.MeshStandardMaterial({color}))};
}
export function molecule(atoms,bonds){
  // atoms: {position:[x,y,z],color,radius}; bonds: [indexA,indexB]; supply verified geometry.
  const group=new THREE.Group();
  for(const a of atoms){const mesh=new THREE.Mesh(new THREE.SphereGeometry(a.radius,20,16),new THREE.MeshStandardMaterial({color:a.color}));mesh.position.set(...a.position);group.add(mesh);}
  for(const [a,b] of bonds){
    const p=new THREE.Vector3(...atoms[a].position),q=new THREE.Vector3(...atoms[b].position),v=q.clone().sub(p);
    if(v.lengthSq()===0)continue;
    const mesh=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,v.length(),12),new THREE.MeshStandardMaterial({color:0x888888}));
    mesh.position.copy(p.clone().add(q).multiplyScalar(.5));mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());group.add(mesh);
  }return group;
}
