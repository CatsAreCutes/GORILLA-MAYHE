export function createWristMenu({onStartRoulette}){
 const root=document.createElement('section');root.id='wrist-menu';root.hidden=true;
 root.innerHTML='<h2>GORILLA MAYHE</h2><p id="menu-map">MAP: JUNGLE</p><p id="menu-note">Press X or Y on the left controller to toggle this menu.</p><p id="roulette-status" hidden>Ready for the challenge?</p><button id="menu-close">GO ON / CLOSE</button><button id="menu-roulette" hidden>START ROULETTE</button>';
 document.body.appendChild(root);
 const close=root.querySelector('#menu-close'),start=root.querySelector('#menu-roulette'),mapText=root.querySelector('#menu-map'),status=root.querySelector('#roulette-status');
 let open=false,rouletteMap=false;
 function render(){root.hidden=!open;start.hidden=!rouletteMap;status.hidden=!rouletteMap;mapText.textContent='MAP: '+(rouletteMap?'ROULETTE ARENA':'JUNGLE');}
 function toggle(){open=!open;render();}
 close.addEventListener('click',toggle);
 start.addEventListener('click',()=>{if(rouletteMap){onStartRoulette();}});
 function updateMap(name){rouletteMap=name==='roulette';render();}
 function updateInput(session){
  if(!session)return;
  for(const source of session.inputSources){
   if(source.handedness!=='left')continue;
   const buttons=source.gamepad?.buttons||[];
   const pressed=!!(buttons[4]?.pressed||buttons[5]?.pressed);
   if(pressed&&!source.__menuWasPressed)toggle();
   source.__menuWasPressed=pressed;
  }
 }
 return {toggle,updateMap,updateInput,get open(){return open;}};
}