# Chrono-Heist: The Glass Vault

**Play it live: https://diorwachira.github.io/ChronoHeist/**

A 3D stealth-puzzle heist that runs in the browser. Every guard, camera, laser, shutter and gondola in the vault follows one 24-second loop. You can rewind, fast-forward and freeze that loop, and leave recordings of yourself behind to hold doors open.

The whole game is one file, `index.html`. Geometry, textures, shaders, animation and sound are all generated in code. The only thing loaded from outside is Three.js, from the jsDelivr CDN.

## The twelve stages

Steal the crystal from the vault core and reach the extraction pad without filling the detection meter. Each wing has its own colour, floor pattern and lighting, so you feel the vault change as you go deeper. A title card announces each new stage.

| # | Stage | Wing | What it teaches |
| --- | --- | --- | --- |
| 1 | The Atrium Perimeter | Cool Cyan Atrium | Reading the loop: a timed bulkhead, a sentry, a camera, a rotating laser. |
| 2 | The Prism Chamber | Cool Cyan Atrium | Two Ghost Echoes hold two pressure plates while you slip through the vault door. |
| 3 | The Pendulum Gallery | Emerald Gallery | Gondolas over an abyss. An echo rides one to an island switch that turns a mirror prism, sending a relay beam into a receptor that drops the barrier. |
| 4 | The Chronos Foundry | Amber Foundry | A two-shutter airlock that only slow-mo and Focus can clear, a crossfire room where an echo's body casts a safe shadow, and drones that emit pulse rings. |
| 5 | The Temporal Rift | Violet Chrono-Lab | Amber fields that ignore your rewind. Rewinding shifts the laser core inside against the watchtower outside until a gap opens. |
| 6 | The Grand Glass Sanctum | Crimson Sanctum | A three-node lock that both echoes and you must step on in the same instant, then a Lockdown sprint as laser walls close. |
| 7 | The Lighthouse Stacks | Cobalt Archive | Data shards. A searchlight spins inside a box of shelving and sweeps four spokes through its gaps; collect three shards in the shelves' shadow. |
| 8 | The Coin Press | Chartreuse Mint | Conveyor belts. Ride the north belt under three stamping presses in rhythm, then come home on the south belt while an echo holds the plate that kills the laser comb. |
| 9 | The Frozen Lake | Glacier Conservatory | Sensor floors. An armed band of tiles rolls across the lake; surf behind it, rest on shard islands, and jump the band on the amber warning. |
| 10 | The Two-Mirror Relay | Rose Reliquary | Two prisms, two plates, two echoes, two sentries. Your own body cuts the relay beam, so jump it or come round the side. |
| 11 | The Orrery | Saffron Observatory | Jump rope. Low beams sweep the dome every few seconds and a tall arm guards the centre. An echo on the plate stops the beams, or skip the echo and jump for a Phantom rating. |
| 12 | The Prismatic Heart | Spectrum Core | The finale: shards, a sensor lake, a belt, two plates for the heart and a Lockdown escape through closing laser walls. The floor shifts through the whole spectrum. |

Every stage can be picked from the Stage Select bar in the inspector. Clearing one awards a rating (Phantom, Master Thief or Operative) based on your run clock against par and how many echoes you used; the best rating per stage is saved in the browser and shown as stars on the bar.

## Hints

Every stage has three hints, from a gentle nudge to a near walkthrough. Press `T` (or **Reveal next hint** in the inspector) to show the next one; they stack under the stage brief. After you are caught twice the game reminds you they exist, and `T` works on the caught screen too. Using the third hint caps that run at Master Thief.

## HUD toggle

Press `U` to cycle the HUD between **Full**, **Minimal** and **Off** (also under **HUD** in the inspector). Minimal keeps the objective, the detection and Focus gauges, the time readouts, the timeline and any hints you have revealed. Off leaves only the scene and a small chip you can click to bring the HUD back. Your choice is remembered.

## First-person view

Press `C` (or **First person** in the inspector) to see through the thief's visor. Click the view to look with the mouse, `Esc` releases it, and `C` switches back. `W` moves where you are looking. Everything else, from echoes to rewinding to bullet-time, works the same.

## Core ideas

**Ghost Echoes.** Pressing `R` saves everything you just did, rewinds the loop to 0.00 and replays it as a hologram. Echoes press plates, ride gondolas and cut laser beams, and guards cannot see them. You can keep two; a third replaces the oldest.

**Focus.** In 0.25× slow-mo the world slows more than you do, for as long as the Focus gauge lasts. It refills at normal speed.

**Lasers are lethal.** A red beam fills the meter the moment it touches you. Low beams and pulse rings can be jumped. Beams in the wing's own colour are harmless signal relays.

**Data shards (stages 7, 9, 11, 12).** The core stays shielded until you have collected every shard. Only you can pick them up, not your echoes.

**Conveyor belts (stages 8, 12).** Belts move you at a steady pace on the world's clock. Walking against one is slow, and stopping on one is not an option.

**Sensor floors (stages 9, 12).** Tiles flash amber just before they arm and glow red while armed. Standing on an armed tile fills the meter fast; you are safe in the air.

**Stamping presses (stage 8).** A press is harmless while raised and ends the run if it comes down on you.

**Rift phase (Stage 5).** Inside an amber field, time keeps running forward while you rewind everything else. The HUD shows the phase offset, and the timeline shows a second, amber playhead for the field's clock.

## Controls

| Action | Key |
| --- | --- |
| Move | `W` `A` `S` `D` |
| Dash, hold to sprint | `Shift` |
| Jump (low beams, pulse rings, gaps) | `F` |
| Rewind time | hold `Q` or `←` |
| Fast-forward time | hold `E` or `→` |
| Freeze time and orbit the camera | `Space` |
| Slow-mo / normal / freeze | `1` `2` `3` |
| Anchor a Ghost Echo | `R` |
| Restart the stage | `Backspace` |
| First-person view | `C` |
| Reveal a hint | `T` |
| HUD full / minimal / off | `U` |
| Free-orbit camera / wireframes | `O` / `V` |
| Mute / legend | `M` / `H` |
| Scrub the loop | drag the timeline |
| Orbit / zoom | drag / mouse wheel |

The same list is in the game, in the **Director & Shader Inspector** panel at the top right. That panel also holds the stage select bar and switches time scale, camera mode, bloom and audio.

## Reading the timeline

The bar along the bottom shows the 24-second loop.

- **THREAT** marks when the spot you are standing on is covered by a vision cone, a pulse ring, a laser, an armed sensor tile or a lowered press.
- **GATE / NODES** shows when timed doors, shutters and presses are open, or which shards, plates, receptors and locks are live.
- **LIVE** is your current run.
- **ECHO 1 / ECHO 2** show each recording, where it stops and holds position, and a white tick wherever it steps onto a plate or node.

## Run it locally

Open `index.html` in a browser. It needs an internet connection the first time, to fetch Three.js.

## Testing

`tests/autopilot.js` drives the real simulation through every stage. Serve the folder (for example `python -m http.server`), open the game, click **Begin**, then run this in the browser console:

```js
(0,eval)(await fetch('/tests/autopilot.js').then(r=>r.text())); T.all()
```

It prints one line per stage; each should end in `win`.

## Built with

- [Three.js](https://threejs.org/) r160 (ES modules via CDN), with its bloom and output post-processing passes
- Custom GLSL for the vision cones, laser beams, glass, floor accents, conduits, static fields, Ghost Echo holograms and the time-scrub distortion
- The Web Audio API for all music and sound effects
