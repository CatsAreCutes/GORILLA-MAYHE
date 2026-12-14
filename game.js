import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import {VRButton} from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/webxr/VRButton.js';
import {createJungle} from './world.js';
import {createChaos} from './events.js';
import {createMovementPhysics} from './physics.js';
import {createWristMenu} from './menu.js';
import {createRoulette} from './roulette.js';
import {gameAudio} from './audio.js';

const scene=new THREE.Scene();scene.background=new THREE.Color(0x87c9e8);scene.fog=new THREE.Fog(0x87c9e8,18,85);
const camera=new THREE.PerspectiveCamera(70,innerWidth/innerHeight,.1,140);camera.position.set(0,1.6,0);
const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.xr.enabled=true;renderer.shadowMap.enabled=true;
document.body.appendChild(renderer.domElement);document.body.appendChild(VRButton.createButton(renderer));
const obstacles=createJungle(scene);
const rig=new THREE.Group();scene.add(rig);rig.position.set(0,0,3);rig.add(camera);
const monkey=new THREE.Group();rig.add(monkey);
const fur=new THREE.MeshStandardMaterial({color:0x7b42bb,roughness:.9}),bellyMat=new THREE.MeshStandardMaterial({color:0xd7b5ed});
const body=new THREE.Mesh(new THREE.SphereGeometry(.34,20,16),fur);body.position.set(0,1.05,0);body.scale.set(.9,1.2,.7);monkey.add(body);
const belly=new THREE.Mesh(new THREE.SphereGeometry(.25,16,12),bellyMat);belly.position.set(0,1.04,-.19);belly.scale.set(.85,1,.35);monkey.add(belly);
const head=new THREE.Mesh(new THREE.SphereGeometry(.27,20,16),fur);head.position.set(0,1.55,-.02);monkey.add(head);
for(const x of [-.105,.105]){const eye=new THREE.Mesh(new THREE.SphereGeometry(.045,12,10),new THREE.MeshBasicMaterial({color:0xffffff}));eye.position.set(x,1.59,-.25);monkey.add(eye);const pupil=new THREE.Mesh(new THREE.SphereGeometry(.02,10,8),new THREE.MeshBasicMaterial({color:0x111111}));pupil.position.set(x,1.59,-.29);monkey.add(pupil);}
const velocity=new THREE.Vector3(),eventElement=document.querySelector('#event');
const chaos=createChaos(scene,velocity,eventElement);
const controllers=[],hands=[];
for(let i=0;i<2;i++){const c=renderer.xr.getController(i);scene.add(c);controllers.push(c);const h=new THREE.Mesh(new THREE.SphereGeometry(.12,16,12),new THREE.MeshStandardMaterial({color:0xffc36a}));scene.add(h);hands.push(h);}
const arenaLights=[];
for(let i=0;i<8;i++){const a=i*Math.PI/4,light=new THREE.Mesh(new THREE.SphereGeometry(.48,16,12),new THREE.MeshStandardMaterial({color:0x56d8c4,emissive:0x245b55}));light.position.set(45+Math.cos(a)*13,3,Math.sin(a)*13);scene.add(light);arenaLights.push(light);}
let currentMap='jungle';
const menu=createWristMenu({onStartRoulette:()=>{if(currentMap==='roulette'){roulette.start();gameAudio.start();}}});
const rouletteStatus=document.querySelector('#roulette-status');
const roulette=createRoulette({scene,velocity,statusElement:rouletteStatus,arenaLights});
const physics=createMovementPhysics({rig,velocity,controllers,hands,chaos,monkey});
document.querySelector('#start').addEventListener('click',()=>{chaos.start();gameAudio.start();document.querySelector('#start').hidden=true;});
const keys={};
addEventListener('keydown',e=>{const k=e.key.toLowerCase();keys[k]=true;if(k==='x'||k==='y')menu.toggle();if(k==='shift')keys.shift=true;});
addEventListener('keyup',e=>{const k=e.key.toLowerCase();keys[k]=false;if(k==='shift')keys.shift=false;});
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
function updateMapTravel(){
 if(currentMap==='jungle'&&Math.hypot(rig.position.x,rig.position.z+49)<3.2){currentMap='roulette';rig.position.set(45,0,-3);velocity.set(0,0,0);menu.updateMap(currentMap);}
 else if(currentMap==='roulette'&&Math.hypot(rig.position.x-45,rig.position.z-15)<3.2){currentMap='jungle';rig.position.set(0,0,-46);velocity.set(0,0,0);menu.updateMap(currentMap);rouletteStatus.textContent='Back in the jungle!';}
}
function animate(){
 const dt=Math.min(renderer.getDelta(),.04),session=renderer.xr.getSession();
 if(session){for(const source of session.inputSources){const i=source.handedness==='left'?0:1;controllers[i].userData.inputSource=source;}menu.updateInput(session);}
 else{controllers[0].userData.inputSource=null;controllers[1].userData.inputSource=null;}
 chaos.update(dt);roulette.update();physics.update(dt,obstacles,keys);if(roulette.active)velocity.y+=(9.8-roulette.gravity)*dt;updateMapTravel();
 renderer.render(scene,camera);
}
menu.updateMap(currentMap);
renderer.setAnimationLoop(animate);