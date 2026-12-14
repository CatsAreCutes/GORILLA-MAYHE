import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
export function createJungle(scene){
 const mat=(c,r=.85)=>new THREE.MeshStandardMaterial({color:c,roughness:r});
 scene.add(new THREE.HemisphereLight(0xdaf4ff,0x385023,2));
 const sun=new THREE.DirectionalLight(0xffffff,2.1);sun.position.set(8,14,5);sun.castShadow=true;scene.add(sun);
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(120,120),mat(0x397b32));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
 function tree(x,z,s=1){
  const g=new THREE.Group();g.position.set(x,0,z);
  const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.18*s,.28*s,2.1*s,8),mat(0x76502b));trunk.position.y=1.05*s;trunk.castShadow=true;g.add(trunk);
  for(let i=0;i<3;i++){const crown=new THREE.Mesh(new THREE.SphereGeometry(.9*s,12,10),mat([0x236c2b,0x2e8734,0x408d35][i]));crown.position.set((i-1)*.48*s,2.2*s+(i%2)*.3*s,0);crown.castShadow=true;g.add(crown);}
  scene.add(g);
 }
 for(let i=0;i<65;i++){const a=Math.random()*Math.PI*2,r=7+Math.random()*31;tree(Math.cos(a)*r,Math.sin(a)*r,.65+Math.random()*.8);}
 function platform(x,y,z,w,d,c){const m=new THREE.Mesh(new THREE.BoxGeometry(w,.35,d),mat(c));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);}
 platform(-3,1,-7,3,2,0xd5a33d);platform(3,2,-12,3,2,0x438bc4);platform(0,.55,-4,2,2,0xc76b48);
 for(const [x,z,c] of [[-8,-10,0xe85b67],[8,-6,0xf2c94c],[7,8,0x9b6be8]]){
  const stem=new THREE.Mesh(new THREE.CylinderGeometry(.18,.24,1.2,10),mat(0xf1e4c7));stem.position.set(x,.6,z);scene.add(stem);
  const cap=new THREE.Mesh(new THREE.SphereGeometry(.75,16,12),mat(c));cap.scale.y=.45;cap.position.set(x,1.25,z);scene.add(cap);
 }
}