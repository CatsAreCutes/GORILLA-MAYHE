# GORILLA MAYHEM

A browser-based Three.js and WebXR jungle movement prototype.

## Run it
Deploy this repository as a **static site** on an HTTPS host, then open it in a WebXR-capable browser on a VR headset. WebXR needs HTTPS (or localhost during local development).

## Controls
- **VR:** enter VR, then hold a controller grip while your hand is close to the ground to push.
- **Desktop preview:** W, A, S, D to move; SPACE to hop.
- Select **START CHAOS** to activate random events.

## Project files
- `index.html` — page structure and HUD.
- `style.css` — HUD styling.
- `game.js` — scene setup, monkey avatar, controller input and movement.
- `world.js` — jungle lighting, trees, platforms and landmarks.
- `events.js` — random events, banana rain, boing, wind, turbo arms and low gravity.
- `audio.js` — procedural sound effects made with the browser audio API.

## Current prototype status
This is an early playable prototype, not a finished Gorilla Tag clone. The controller movement and grip mapping need testing on the actual Quest headset. Collision handling, arm reach, floor contact and movement feel still need more tuning.
