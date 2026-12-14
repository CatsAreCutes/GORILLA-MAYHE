# GORILLA MAYHEM

A browser-based Three.js / WebXR gorilla-movement prototype.

## Run it

This is a static website. Serve the repository with a static host such as Render, then open the site in a WebXR-capable browser on a VR headset. WebXR requires a secure context (HTTPS, or localhost for local development).

## Controls

- In VR: use the headset's VR button, then press and hold a controller grip while your hand is close to the ground to push.
- Desktop preview: use W, A, S, D to move.
- Select **START CHAOS** to begin random jungle events.

## Files

- `index.html` — page structure and HUD.
- `style.css` — HUD and page styling.
- `game.js` — Three.js scene, monkey avatar, controller input, movement prototype, and random events.

## Prototype notes

This is an early prototype, not a finished Gorilla Tag clone. Controller mappings and movement feel should be tested on the target Quest headset. The current arm-push system is intentionally simple and will need tuning for reliable ground contact, collisions, and comfortable movement.
