import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import {VRButton} from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/webxr/VRButton.js';
import {createJungle} from './world.js';
import {createChaos} from './events.js';
import {gameAudio} from './audio.js';

const scene=new THREE.Scene();scene.background=new THREE.Color(0x87c9e8);scene.fog=new THREE.Fog(0x87c9e8,18,75);
const camera=new THREE.PerspectiveCamera(70,innerWidth/innerHeight,.1,120);camera.position.set(0,1.6,4);
const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.xr.enabled=true;renderer.shadowMap.enabled=true;
document.body.appendChild(renderer.domElement);document.body.appendChild(VRButton.createButton(renderer));
createJungle(scene);
const rig=new THREE.Group();scene.add(rig);rig.position.set(0,0,3);rig.add(camera);
const monkey=new THREE.Group();rig.add(monkey);
const fur=new THREE.MeshStandardMaterial({color:0x7b42bb,roughness:.9}),bellyMat=new THREE.MeshStandardMaterial({color:0xd7b5ed});
const body=new THREE.Mesh(new THREE.SphereGeometry(.34,20,16),fur);body.position.set(0,1.05,0);body.scale.set(.9,1.2,.7);monkey.add(body);
const belly=new THREE.Mesh(new THREE.SphereGeometry(.25,16,12),bellyMat);belly.position.set(0,1.04,-.19);belly.scale.set(.85,1,.35);monkey.add(belly);
const head=new THREE.Mesh(new THREE.SphereGeometry(.27,20,16),fur);head.position.set(0,1.55,-.02);monkey.add(head);
for(const x of [-.105,.105]){const eye=new THREE.Mesh(new THREE.SphereGeometry(.045,12,10),new THREE.MeshBasicMaterial({color:0xffffff}));eye.position.set(x,1.59,-.25);monkey.add(eye);const pupil=new THREE.Mesh(new THREE.SphereGeometry(.02,10,8),new THREE.MeshBasicMaterial({color:0x111111}));pupil.position.set(x,1.59,-.29);monkey.add(pupil);}
const velocity=new THREE.Vector3(),chaos=createChaos(scene,velocity,document.querySelector('#event'));
document.querySelector('#start').addEventListener('click',()=>{chaos.start();gameAudio.start();document.querySelector('#start').hidden=true;});
const controllers=[],hands=[],previous=[];
for(let i=0;i<2;i++){const c=renderer.xr.getController(i);scene.add(c);controllers.push(c);const h=new THREE.Mesh(new THREE.SphereGeometry(.12,16,12),new THREE.MeshStandardMaterial({color:0xffc36a}));scene.add(h);hands.push(h);}
const keys={};addEventListener('keydown',e=>keys[e.key.toLowerCase()]=true);addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
function updateMovement(dt){
 const session=renderer.xr.getSession();
 for(let i=0;i<2;i++){
  const c=controllers[i],h=hands[i];
  if(!session){h.visible=false;previous[i]=null;continue;}
  const p=new THREE.Vector3();c.getWorldPosition(p);h.position.copy(p);h.visible=true;
  const grip=c.userData.inputSource?.gamepad?.buttons?.[1]?.pressed;
  if(grip&&p.y<.62&&previous[i]){const d=p.clone().sub(previous[i]),boost=chaos.pushMultiplier;rig.position.x-=d.x*boost;rig.position.z-=d.z*boost;velocity.x-=d.x*4;velocity.z-=d.z*4;}
  previous[i]=p.clone();
 }
 if(session){for(const source of session.inputSources){const i=source.handedness==='left'?0:1;controllers[i].userData.inputSource=source;}}
 else{if(keys.w)rig.position.z-=dt*4;if(keys.s)rig.position.z+=dt*4;if(keys.a)rig.position.x-=dt*4;if(keys.d)rig.position.x+=dt*4;if(keys[' ']){velocity.y=4.5;keys[' ']=false;gameAudio.jump();}}
 velocity.y-=chaos.gravity*dt;rig.position.addScaledVector(velocity,dt);velocity.x*=.985;velocity.z*=.985;
 if(rig.position.y<0){rig.position.y=0;velocity.y=Math.max(0,velocity.y);}rig.position.y=Math.max(0,rig.position.y);
}
function animate(){const dt=Math.min(renderer.getDelta(),.04);chaos.update(dt);updateMovement(dt);renderer.render(scene,camera);}
renderer.setAnimationLoop(animate);