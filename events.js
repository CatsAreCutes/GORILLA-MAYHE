import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import {gameAudio} from './audio.js';
const NAMES=['BANANA RAIN','BOING MODE','WINDY JUNGLE','TURBO ARMS','LOW GRAVITY'];
export function createChaos(scene,velocity,eventElement){
 let active=false,lastEvent=0,current='CALM',bananas=[],turboUntil=0;
 function trigger(){
  current=NAMES[Math.floor(Math.random()*NAMES.length)];eventElement.textContent='EVENT: '+current+'!';lastEvent=performance.now();gameAudio.event();
  if(current==='BANANA RAIN')for(let i=0;i<22;i++){const b=new THREE.Mesh(new THREE.TorusGeometry(.16,.06,8,14,Math.PI*1.5),new THREE.MeshStandardMaterial({color:0xffd52b}));b.position.set((Math.random()-.5)*20,8+Math.random()*10,-Math.random()*28);scene.add(b);bananas.push(b);}
  if(current==='BOING MODE'){velocity.y=6;gameAudio.jump();}
  if(current==='WINDY JUNGLE'){velocity.x+=(Math.random()-.5)*7;velocity.z+=(Math.random()-.5)*7;}
  if(current==='TURBO ARMS')turboUntil=lastEvent+8500;
 }
 return {start(){if(!active){active=true;trigger();}},update(dt){if(active&&performance.now()-lastEvent>8500)trigger();for(const b of bananas){b.position.y-=dt*5;if(b.position.y<0)b.position.y=10;}},get gravity(){return current==='LOW GRAVITY'?2:9.8;},get pushMultiplier(){return performance.now()<turboUntil?2.8:1.8;},get active(){return active;}};
}