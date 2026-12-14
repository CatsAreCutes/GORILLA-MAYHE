# GORILLA MAYHE

A browser-based Three.js / WebXR gorilla-movement prototype.

## Controls
- Quest: enter VR and push off the floor with controller grips to move.
- Wrist menu: press **X or Y on the left controller** to open/close it.
- Sliding: build up speed, then click the **left thumbstick** to slide. Sliding preserves momentum with reduced friction.
- Desktop preview: **WASD** move, **SPACE** hop, **SHIFT** slide, **X/Y** menu.
- Select **START CHAOS** for random jungle events.

## Maps and modes
Enter the glowing **SILLY ROULETTE ARENA** portal at the edge of the jungle. The wrist menu shows **START SILLY ROULETTE** only while inside that arena. The five-round challenge randomly selects harmless effects: banana storm, super bounce, turbo dash, low gravity, and color party. No weapons or lethal outcomes are involved.

## Files
- `index.html` — page and HUD.
- `style.css` — interface and wrist menu.
- `game.js` — scene and game loop.
- `world.js` — jungle, obstacles, and portals.
- `physics.js` — arm-push movement, collision, and slide integration.
- `sliding.js` — momentum-based slide controller.
- `menu.js` — X/Y wrist menu and map-specific button.
- `roulette.js` — random-effects challenge.
- `events.js` — jungle chaos events.
- `audio.js` — procedural sound effects.

## Prototype notes
This is an early prototype. Controller input mappings, collision feel, and slide activation need testing on the target Quest headset.