import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
export function createJungle(scene){
 const mat=(c,r=.85)=>new THREE.MeshStandardMaterial({color:c,roughness:r}),obstacles=[];
 scene.add(new THREE.HemisphereLight(0xdaf4ff,0x385023,2));
 const sun=new THREE.DirectionalLight(0xffffff,2.1);sun.position.set(8,14,5);sun.castShadow=true;scene.add(sun);
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(120,120),mat(0x397b32));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
 function tree(x,z,s=1){
  const g=new THREE.Group();g.position.set(x,0,z);
  const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.18*s,.28*s,2.1*s,8),mat(0x76502b));trunk.position.y=1.05*s;trunk.castShadow=true;g.add(trunk);
  for(let i=0;i<3;i++){const crown=new THREE.Mesh(new THREE.SphereGeometry(.9*s,12,10),mat([0x236c2b,0x2e8734,0x408d35][i]));crown.position.set((i-1)*.48*s,2.2*s+(i%2)*.3*s,0);crown.castShadow=true;g.add(crown);}
  scene.add(g);obstacles.push({x,z,halfX:.32*s,halfZ:.32*s,top:2.1*s});
 }
 for(let i=0;i<95;i++){const a=Math.random()*Math.PI*2,r=8+Math.random()*43;tree(Math.cos(a)*r,Math.sin(a)*r,.65+Math.random()*.8);}
 function platform(x,y,z,w,d,c){const m=new THREE.Mesh(new THREE.BoxGeometry(w,.35,d),mat(c));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);obstacles.push({x,z,halfX:w/2,halfZ:d/2,top:y+.35});}
 platform(-3,1,-7,3,2,0xd5a33d);platform(3,2,-12,3,2,0x438bc4);platform(0,.55,-4,2,2,0xc76b48);
 platform(-12,1.8,7,4,3,0x9b6be8);platform(12,2.6,11,4,3,0xe0a63c);platform(18,1.2,-14,5,3,0x48a6a0);
 for(const [x,z,c] of [[-8,-10,0xe85b67],[8,-6,0xf2c94c],[7,8,0x9b6be8],[-20,18,0xe85b67],[23,8,0xf2c94c]]){
  const stem=new THREE.Mesh(new THREE.CylinderGeometry(.18,.24,1.2,10),mat(0xf1e4c7));stem.position.set(x,.6,z);scene.add(stem);
  const cap=new THREE.Mesh(new THREE.SphereGeometry(.75,16,12),mat(c));cap.scale.y=.45;cap.position.set(x,1.25,z);scene.add(cap);
 }
 function portal(x,z,color,label){
  const ring=new THREE.Mesh(new THREE.TorusGeometry(1.5,.16,12,36),new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.45}));ring.position.set(x,1.7,z);scene.add(ring);
  for(const side of [-1,1]){const post=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,3.4,10),mat(color));post.position.set(x+side*1.5,1.7,z);scene.add(post);}
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=128;const ctx=canvas.getContext('2d');ctx.fillStyle='#ffffff';ctx.font='bold 54px Arial';ctx.textAlign='center';ctx.fillText(label,256,82);
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(4,1),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(canvas),transparent:true,side:THREE.DoubleSide}));sign.position.set(x,3.8,z);scene.add(sign);
 }
 portal(0,-49,0xffdc55,'SILLY ROULETTE ARENA');
 const arenaFloor=new THREE.Mesh(new THREE.CircleGeometry(18,48),mat(0x574b78));arenaFloor.rotation.x=-Math.PI/2;arenaFloor.position.set(45,0,0);scene.add(arenaFloor);
 const arenaRing=new THREE.Mesh(new THREE.TorusGeometry(17.5,.35,12,64),new THREE.MeshStandardMaterial({color:0xffd45c,emissive:0x6a4310,emissiveIntensity:.6}));arenaRing.rotation.x=Math.PI/2;arenaRing.position.set(45,.25,0);scene.add(arenaRing);
 for(let i=0;i<10;i++){const a=i*Math.PI/5,p=new THREE.Mesh(new THREE.CylinderGeometry(.25,.4,3,10),mat(i%2?0x56d8c4:0xf47a9a));p.position.set(45+Math.cos(a)*13,1.5,Math.sin(a)*13);scene.add(p);}
 portal(45,15,0x70f0d0,'RETURN TO JUNGLE');
 return obstacles;
}