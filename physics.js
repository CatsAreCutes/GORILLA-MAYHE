import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import {createSliding} from './sliding.js';

// Arm-push locomotion with floor grounding, obstacle collision, momentum and sliding.
export function createMovementPhysics({rig,velocity,controllers,hands,chaos,monkey}){
 const previous=[null,null],radius=.34,slide=createSliding({rig,velocity,monkey});
 function pushFromHands(){
  for(let i=0;i<2;i++){
   const controller=controllers[i],hand=hands[i],source=controller.userData.inputSource;
   if(!source){hand.visible=false;previous[i]=null;continue;}
   const p=new THREE.Vector3();controller.getWorldPosition(p);hand.position.copy(p);hand.visible=true;
   const grip=!!source.gamepad?.buttons?.[1]?.pressed;
   if(grip&&p.y<.72&&previous[i]){
    const delta=p.clone().sub(previous[i]);
    rig.position.x-=delta.x*chaos.pushMultiplier;
    rig.position.z-=delta.z*chaos.pushMultiplier;
    velocity.x-=delta.x*4.5;velocity.z-=delta.z*4.5;
   }
   previous[i]=p.clone();
  }
 }
 function resolveWorldCollisions(obstacles){
  for(const o of obstacles){
   const dx=rig.position.x-o.x,dz=rig.position.z-o.z;
   const ox=o.halfX+radius-Math.abs(dx),oz=o.halfZ+radius-Math.abs(dz);
   if(ox>0&&oz>0&&rig.position.y<o.top){
    if(ox<oz){rig.position.x+=Math.sign(dx||1)*ox;velocity.x=0;}
    else{rig.position.z+=Math.sign(dz||1)*oz;velocity.z=0;}
   }
  }
  rig.position.x=THREE.MathUtils.clamp(rig.position.x,-55,65);
  rig.position.z=THREE.MathUtils.clamp(rig.position.z,-58,58);
 }
 function update(dt,obstacles,keys){
  const inVR=controllers.some(c=>!!c.userData.inputSource);
  if(inVR)pushFromHands();
  else{
   for(const h of hands)h.visible=false;
   const forward=new THREE.Vector3(0,0,-1).applyQuaternion(rig.quaternion);
   const right=new THREE.Vector3(1,0,0).applyQuaternion(rig.quaternion);
   const input=new THREE.Vector3();
   if(keys.w)input.add(forward);if(keys.s)input.sub(forward);
   if(keys.d)input.add(right);if(keys.a)input.sub(right);
   if(input.lengthSq())input.normalize();
   velocity.x+=input.x*dt*11;velocity.z+=input.z*dt*11;
   if(keys[' ']){velocity.y=4.5;keys[' ']=false;}
  }
  const isSliding=slide.update(dt,controllers,keys);
  velocity.y-=chaos.gravity*dt;
  rig.position.addScaledVector(velocity,dt);
  const horizontalDrag=isSliding?.992:.965;
  velocity.x*=Math.pow(horizontalDrag,dt*60);
  velocity.z*=Math.pow(horizontalDrag,dt*60);
  if(rig.position.y<0){rig.position.y=0;velocity.y=Math.max(0,velocity.y);}
  resolveWorldCollisions(obstacles);
 }
 return {update,get sliding(){return slide.active;}};
}