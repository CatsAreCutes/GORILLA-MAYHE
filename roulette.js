import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import {gameAudio} from './audio.js';
const OUTCOMES=[
 {name:'BANANA STORM',description:'A shower of bananas!',run:({scene})=>{for(let i=0;i<18;i++){const b=new THREE.Mesh(new THREE.TorusGeometry(.16,.06,8,14,Math.PI*1.5),new THREE.MeshStandardMaterial({color:0xffd52b}));b.position.set(45+(Math.random()-.5)*24,5+Math.random()*8,(Math.random()-.5)*24);scene.add(b);}} },
 {name:'SUPER BOUNCE',description:'Boing! Enjoy a giant hop.',run:({velocity})=>{velocity.y=8;}},
 {name:'TURBO DASH',description:'A quick burst of speed.',run:({velocity})=>{velocity.x+=(Math.random()-.5)*8;velocity.z+=(Math.random()-.5)*8;}},
 {name:'LOW GRAVITY',description:'Floaty feet for a moment.',run:({setFloaty})=>setFloaty(5)},
 {name:'COLOR PARTY',description:'The arena lights up!',run:({arenaLights})=>arenaLights.forEach((light,i)=>light.material.color.setHSL(Math.random(),.8,.58))}
];
export function createRoulette({scene,velocity,statusElement,arenaLights}){
 let active=false,round=0,nextAt=0,floatyUntil=0;
 function draw(){
  round++;
  const outcome=OUTCOMES[Math.floor(Math.random()*OUTCOMES.length)];
  statusElement.textContent='ROUND '+round+': '+outcome.name+' — '+outcome.description;
  outcome.run({scene,velocity,arenaLights,setFloaty(seconds){floatyUntil=performance.now()+seconds*1000;}});
  gameAudio.event();nextAt=performance.now()+4200;
  if(round>=5){active=false;statusElement.textContent+='  •  GAME COMPLETE! Press START ROULETTE to play again.';}
 }
 return {
  start(){if(active)return;active=true;round=0;statusElement.textContent='Roulette challenge starting...';draw();},
  update(){if(active&&performance.now()>=nextAt)draw();},
  get active(){return active;},
  get gravity(){return performance.now()<floatyUntil?2:9.8;}
 };
}