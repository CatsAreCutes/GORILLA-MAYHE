import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

// Small, predictable arm-push and body-collision system for the prototype.
export function createMovementPhysics({rig,velocity,controllers,hands,chaos}){
 const previous=[null,null],radius=.34;
 function pushFromHands(){
  for(let i=0;i<2;i++){
   const controller=controllers[i],hand=hands[i],session=controller.userData.inputSource;
   if(!session){hand.visible=false;previous[i]=null;continue;}
   const p=new THREE.Vector3();controller.getWorldPosition(p);hand.position.copy(p);hand.visible=true;
   const grip=session.gamepad?.buttons?.[1]?.pressed;
   if(grip&&p.y<.62&&previous[i]){
    const delta=p.clone().sub(previous[i]);
    rig.position.x-=delta.x*chaos.pushMultiplier;
    rig.position.z-=delta.z*chaos.pushMultiplier;
    velocity.x-=delta.x*4.2;velocity.z-=delta.z*4.2;
   }
   previous[i]=p.clone();
  }
 }
 function resolveWorldCollisions(obstacles){
  // Keep the player's ground-level body from passing through trunk/platform bounds.
  for(const obstacle of obstacles){
   const dx=rig.position.x-obstacle.x,dz=rig.position.z-obstacle.z;
   const ox=obstacle.halfX+radius-Math.abs(dx),oz=obstacle.halfZ+radius-Math.abs(dz);
   if(ox>0&&oz>0&&rig.position.y<obstacle.top){
    if(ox<oz){rig.position.x+=Math.sign(dx||1)*ox;velocity.x=0;}
    else{rig.position.z+=Math.sign(dz||1)*oz;velocity.z=0;}
   }
  }
  rig.position.x=THREE.MathUtils.clamp(rig.position.x,-55,55);
  rig.position.z=THREE.MathUtils.clamp(rig.position.z,-55,55);
 }
 function update(dt,obstacles,keys){
  const session=controllers[0].userData.inputSource||controllers[1].userData.inputSource;
  if(session)pushFromHands();
  else{
   for(const h of hands)h.visible=false;
   if(keys.w)rig.position.z-=dt*4;if(keys.s)rig.position.z+=dt*4;
   if(keys.a)rig.position.x-=dt*4;if(keys.d)rig.position.x+=dt*4;
   if(keys[' ']){velocity.y=4.5;keys[' ']=false;}
  }
  velocity.y-=chaos.gravity*dt;
  rig.position.addScaledVector(velocity,dt);
  velocity.x*=.985;velocity.z*=.985;
  if(rig.position.y<0){rig.position.y=0;velocity.y=Math.max(0,velocity.y);}
  rig.position.y=Math.max(0,rig.position.y);
  resolveWorldCollisions(obstacles);
 }
 return {update};
}