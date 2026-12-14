import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import { VRButton } from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/webxr/VRButton.js';

const scene=new THREE.Scene();
scene.background=new THREE.Color(0x87c9e8);
scene.fog=new THREE.Fog(0x87c9e8,18,65);
const camera=new THREE.PerspectiveCamera(70,innerWidth/innerHeight,.1,100);
camera.position.set(0,1.6,4);
const renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setSize(innerWidth,innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.xr.enabled=true;
renderer.shadowMap.enabled=true;
document.body.appendChild(renderer.domElement);
document.body.appendChild(VRButton.createButton(renderer));

scene.add(new THREE.HemisphereLight(0xdaf4ff,0x385023,2));
const sun=new THREE.DirectionalLight(0xffffff,2.1);
sun.position.set(8,14,5);sun.castShadow=true;scene.add(sun);
const mat=(c,r=.8)=>new THREE.MeshStandardMaterial({color:c,roughness:r});
const ground=new THREE.Mesh(new THREE.PlaneGeometry(120,120),mat(0x397b32));
ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);

const rig=new THREE.Group();scene.add(rig);rig.position.set(0,0,3);rig.add(camera);
const monkey=new THREE.Group();rig.add(monkey);
const body=new THREE.Mesh(new THREE.SphereGeometry(.34,20,16),mat(0x7b42bb));
body.position.set(0,1.05,0);body.scale.set(.9,1.2,.7);monkey.add(body);
const belly=new THREE.Mesh(new THREE.SphereGeometry(.25,16,12),mat(0xd7b5ed));
belly.position.set(0,1.04,-.19);belly.scale.set(.85,1,.35);monkey.add(belly);
const head=new THREE.Mesh(new THREE.SphereGeometry(.27,20,16),mat(0x884dcc));
head.position.set(0,1.55,-.02);monkey.add(head);
for(const x of [-.105,.105]){
 const eye=new THREE.Mesh(new THREE.SphereGeometry(.045,12,10),mat(0xffffff));
 eye.position.set(x,1.59,-.25);monkey.add(eye);
 const pupil=new THREE.Mesh(new THREE.SphereGeometry(.02,10,8),mat(0x111111));
 pupil.position.set(x,1.59,-.29);monkey.add(pupil);
}
function tree(x,z,s=1){
 const g=new THREE.Group();g.position.set(x,0,z);
 const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.18*s,.28*s,2.1*s,8),mat(0x76502b));
 trunk.position.y=1.05*s;g.add(trunk);
 for(let i=0;i<3;i++){
  const crown=new THREE.Mesh(new THREE.SphereGeometry(.9*s,12,10),mat([0x236c2b,0x2e8734,0x408d35][i]));
  crown.position.set((i-1)*.48*s,2.2*s+(i%2)*.3*s,0);g.add(crown);
 }
 scene.add(g);
}
for(let i=0;i<55;i++){const a=Math.random()*Math.PI*2,r=7+Math.random()*27;tree(Math.cos(a)*r,Math.sin(a)*r,.65+Math.random()*.8);}
function platform(x,y,z,sx,sz,c){
 const m=new THREE.Mesh(new THREE.BoxGeometry(sx,.35,sz),mat(c));
 m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);
}
platform(-3,1,-7,3,2,0xd5a33d);
platform(3,2,-12,3,2,0x438bc4);
platform(0,.55,-4,2,2,0xc76b48);

const controllers=[],hands=[];
for(let i=0;i<2;i++){
 const controller=renderer.xr.getController(i);scene.add(controller);controllers.push(controller);
 const hand=new THREE.Mesh(new THREE.SphereGeometry(.12,14,12),mat(0xffc36a));
 scene.add(hand);hands.push(hand);
}
let velocity=new THREE.Vector3(),last=[],chaos=false,lastEvent=0,eventName='Jungle is calm... for now.',bananas=[];
const eventEl=document.querySelector('#event');
const events=['BANANA RAIN','BOING MODE','WINDY JUNGLE','TURBO ARMS','LOW GRAVITY'];
function chaosEvent(){
 const e=events[Math.floor(Math.random()*events.length)];
 eventName=e;eventEl.textContent='EVENT: '+e+'!';lastEvent=performance.now();
 if(e==='BANANA RAIN'){
  for(let i=0;i<24;i++){
   const b=new THREE.Mesh(new THREE.TorusGeometry(.16,.06,8,14,Math.PI*1.5),mat(0xffd52b));
   b.position.set((Math.random()-.5)*18,8+Math.random()*8,-Math.random()*22);
   scene.add(b);bananas.push(b);
  }
 }
 if(e==='BOING MODE')velocity.y=5;
 if(e==='WINDY JUNGLE')velocity.x+=(Math.random()-.5)*5;
}
document.querySelector('#start').addEventListener('click',()=>{
 chaos=true;chaosEvent();document.querySelector('#start').style.display='none';
});
window.keys={};
addEventListener('keydown',e=>window.keys[e.key.toLowerCase()]=true);
addEventListener('keyup',e=>window.keys[e.key.toLowerCase()]=false);
addEventListener('resize',()=>{
 camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);
});
function animate(){
 const dt=Math.min(renderer.getDelta(),.04);
 if(chaos&&performance.now()-lastEvent>8500)chaosEvent();
 const session=renderer.xr.getSession();
 for(let i=0;i<2;i++){
  const controller=controllers[i],hand=hands[i];
  if(session){
   const source=controller.userData.inputSource;
   const p=new THREE.Vector3();controller.getWorldPosition(p);
   hand.position.copy(p);hand.visible=true;
   const grip=source?.gamepad?.buttons?.[1]?.pressed;
   if(grip&&p.y<.55&&last[i]){
    const delta=p.clone().sub(last[i]);
    rig.position.x-=delta.x*1.8;rig.position.z-=delta.z*1.8;
    velocity.x-=delta.x*4;velocity.z-=delta.z*4;
   }
   last[i]=p.clone();
  }else{hand.visible=false;}
 }
 if(session){
  for(const source of session.inputSources){
   const i=source.handedness==='left'?0:1;
   controllers[i].userData.inputSource=source;
  }
 }else{
  const keys=window.keys;
  if(keys.w)rig.position.z-=dt*4;if(keys.s)rig.position.z+=dt*4;
  if(keys.a)rig.position.x-=dt*4;if(keys.d)rig.position.x+=dt*4;
 }
 const gravity=eventName==='LOW GRAVITY'?2:9.8;
 velocity.y-=gravity*dt;rig.position.addScaledVector(velocity,dt);
 velocity.x*=.985;velocity.z*=.985;
 if(rig.position.y<0){rig.position.y=0;velocity.y=Math.max(0,velocity.y);}
 rig.position.y=Math.max(0,rig.position.y);
 for(const b of bananas){b.position.y-=dt*5;if(b.position.y<0)b.position.y=9;}
 renderer.render(scene,camera);
}
renderer.setAnimationLoop(animate);