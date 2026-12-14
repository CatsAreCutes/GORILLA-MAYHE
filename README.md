# GORILLA MAYHE

A browser-based Three.js / WebXR gorilla-movement prototype.

## Controls
- Quest: enter VR, hold a controller grip near the ground to push.
- Quest wrist menu: press **X or Y on the left controller** to toggle it.
- Desktop preview: **WASD** to move, **SPACE** to hop, **X/Y** to toggle the menu.
- Select **START CHAOS** for random jungle events.

## Maps and modes
Walk through the glowing **SILLY ROULETTE ARENA** portal at the far edge of the jungle to enter the separate arena. Walk through **RETURN TO JUNGLE** to go back. The wrist menu only shows **START ROULETTE** while inside the arena.

Silly Roulette is a harmless five-round random-effects challenge: banana storm, super bounce, turbo dash, low gravity, and color party. It does not use weapons or lethal outcomes.

## Files
- `index.html` — page and HUD.
- `style.css` — interface and wrist menu.
- `game.js` — main scene and game loop.
- `world.js` — expanded jungle, obstacles, and arena portals.
- `physics.js` — controller arm-push movement and basic obstacle collision.
- `menu.js` — X/Y wrist menu and map-specific button.
- `roulette.js` — five-round random-effects challenge.
- `events.js` — random jungle events.
- `audio.js` — procedural sound effects.

## Prototype notes
This is still an early prototype. Controller input mappings, movement feel, collisions and portal distances need testing on the target Quest headset.