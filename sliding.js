// Momentum-based slide controller. Hold the left thumbstick click (or Shift in desktop preview) to slide.
export function createSliding({velocity,monkey}){
 let sliding=false;
 function update(dt,controllers,keys){
  const left=controllers[0]?.userData.inputSource;
  const buttons=left?.gamepad?.buttons||[];
  // Oculus Touch thumbstick-click is button 2; Shift is the desktop preview equivalent.
  const requested=!!(keys.shift||buttons[2]?.pressed);
  const speed=Math.hypot(velocity.x,velocity.z);
  sliding=requested&&speed>1.15;
  monkey.position.y=sliding?-.16:0;
  return sliding;
 }
 return {update,get active(){return sliding;}};
}