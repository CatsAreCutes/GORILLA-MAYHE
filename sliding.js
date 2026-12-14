// Momentum-based slide controller. Hold the left stick-click (or Shift in desktop preview) to slide.
export function createSliding({rig,velocity,monkey}){
 let sliding=false;
 const state={get active(){return sliding;}};
 function update(dt,controllers,keys){
  const left=controllers[0]?.userData.inputSource;
  const buttons=left?.gamepad?.buttons||[];
  const requested=!!(keys.shift||buttons[3]?.pressed);
  const speed=Math.hypot(velocity.x,velocity.z);
  sliding=requested&&speed>1.15;
  if(sliding){
   const drag=Math.pow(.992,dt*60);
   velocity.x*=drag;velocity.z*=drag;
   const forward=monkey.getWorldDirection?null:null;
   // Slightly lower the avatar while sliding; preserve floor contact.
   monkey.position.y=-.16;
  }else{
   monkey.position.y=0;
  }
  return sliding;
 }
 return {update,state,get active(){return sliding;}};
}
