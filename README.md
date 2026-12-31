# Carapace Keep

**Your fortress has six legs.** Pip is an atlas beetle carrying the last city in the world. Keep his guns pointed into the swarm, open his wings when the barrels run hot, and leave room on the shell for one more passenger.

[Play now](https://nearbycoder.github.io/carapace-keep/play/) · [Home and trailer](https://nearbycoder.github.io/carapace-keep/) · [Transcript](media/transcript.txt) · [Support nearbycoder](https://buymeacoffee.com/nearbycoder)

[![Pip faces the Glass Regent in the shallows](media/screens/regent.webp)](https://nearbycoder.github.io/carapace-keep/play/)

Carapace Keep is a free single-player tower defense and incremental game. The four-act campaign takes you across 24 crossings, three giant encounters and a final escort. Keep your build after the credits for seeded caravan routes, optional charters and Star Watch. You can play at your own pace. The game has no account, ads, tracking, purchases or real-time gates.

## Your first crossing

1. Pick **Begin crossing**. Tap or click a pack, or hold a turn control. Guns fire inside their arcs. Keep the gold sight within 18° of a target while aiming by hand for 25% more damage.
2. Sweep the gold sight over loose brass. Spend 24 on **Twin Trunnion** for a rear cannon. Two groups directly across from each other make a good first target.
3. Vent for three seconds of cool fire. A pulse buys space. Hold the sight on a green SOS or cast **Rescue** to pull the oldest signal aboard at once.
4. At the first well, look in Automata for **Clockwork Helm** and **Brass Rake**. A manual turn takes priority over the helm for two seconds. Pick a road for its supplies or rewards.
5. Watch the red warning chevrons. Hold the gold sight on the incoming gust or have the wings open when it hits. Break a giant’s bright joints to bring down its guard.

The **Forge** pauses combat. Start in **Picks**, or inspect a branch for prices, prerequisites and a preview. The 90 grafts span Foundry, Automata, Bastion, Pinion, Alembic, Mirrors, Anchors, Garden and Convoy. Each also has a training track with 30 ranks and a bulk purchase option. Training is counted separately.

Use **Sockets** to move between cannon, mortar, mirror and hive builds at no charge once you unlock them. Try a Sap Mortar next to a Mirror Lance with Hot Glass, or spin a chain mine through a pack. After your first molt, choose Heavy Bastion, Spin Engine or Living Swarm. At a well, **Body → Rebuild** refunds all graft and training costs. Body changes are free there too. If you fall, keep your brass and upgrades and retry the crossing with a repaired shell.

## Controls

| Action | Touch or mouse | Keyboard | Standard gamepad |
| --- | --- | --- | --- |
| Start | Begin crossing or tap the field | Enter | A |
| Aim and spin | Tap a bearing, point and hold, or hold either turn arrow | A / D or ← / → | Left stick, LB / RB or D-pad left / right |
| Vent wings | Vent | V | X |
| Pulse | Pulse | Space | A |
| Cast a line | Rescue | R | Y |
| Toggle fitted helm | Auto aim | H | R3 |
| Build | Forge | F | B |
| Route log | Crossing name | G | View |
| Pause and settings | Pause | Esc / P | Start |
| Mute | Speaker | M | Settings |
| Navigate a menu | Tap controls | Tab / Shift + Tab or arrows | D-pad or stick, LB / RB cycle |
| Confirm / back | Choose / close | Enter / Esc | A / B |

Press a button to wake a standard controller. Disconnecting the active pad pauses play. Some browsers require a click, tap or key for audio even after a controller gesture. File selection and downloads use the browser’s native dialogs.

**Pause → Settings** has Gentle, Standard and Peril, ½× to 2× march speed, aim snap, high contrast, fewer flashes, less motion, light graphics, captions, hints and independent volume controls. **Field guide** explains enemies and timing. **Lookout** freezes combat for photos. Use the camera buttons or W/A/S/D and −/=, toggle a clean view with C or pad X, and visit each balcony with Crew. Tap to greet the crew. A certain beetle likes the fruit on the homepage.

## Saves and replay

The game saves in this browser every six seconds, after decisions and when the page hides. Return to **Play** to resume at the same point. Hidden tabs suspend combat. Foragers bring back 2 brass per whole minute plus 2 per molt, doubled with Night Shift, capped at 240 minutes. The welcome panel shows the actual time and income. No waves advance while away.

Use **Pause → Saves** to export JSON, import with a confirmation, keep a checkpoint or restore it. One safety copy is shared by manual checkpoints, rebuilding, starting over and opening another save. Export a file before clearing browser data or moving to a new device. A versioned checksum and simulation checks catch damaged saves. A previous autosave helps recover from corruption. A stale tab stops writing if another tab saves.

**New journey** offers an optional seed from 1 to 2,000,000,000. The same seed and choices reproduce a route. After the story, follow moving stars by hand to call the outpost mirrors. Three stars in a crossing earn a lacquer finish for that watch. The procedural logbook holds up to crossing 9,999.

## Run from a checkout

The static site, assets, game bundle and WebAssembly are checked in. With Node.js 26 you can serve them immediately.

```sh
npm run serve
```

Open [the local site](http://127.0.0.1:47831/carapace-keep/) or [play directly](http://127.0.0.1:47831/carapace-keep/play/). Set `PORT` to choose another port. Use HTTP or HTTPS, with WebGL 2 and WebAssembly enabled. The server binds to loopback and mounts the same project path as Pages.

### Build from source

Use Node.js 26, npm and [Blood](https://blood-lang.org/) **0.0.28** with a WebAssembly-capable LLVM clang and wasm-ld. The release build used LLVM and lld 22.1.8 on macOS. The script checks `~/.blood/toolchains/v0.0.28/blood` and then `blood` on PATH. It detects Homebrew LLVM and lld on macOS. You can also set `BLOOD`, `BLOOD_CC` and `BLOOD_WASM_LD` to the three executable paths. Blood needs a private database outside the checkout. The default is a per-checkout directory under `$XDG_CACHE_HOME/carapace-keep` or `~/.cache/carapace-keep`. Override it with `KEEP_DB`.

```sh
npm ci
npm run build
npm run check:sim
npm test
npm run verify
```

- `npm run sim` builds the Blood library for `wasm32-unknown-unknown`. The module imports nothing. Blood lint advises that the 76-byte Unit exceeds its 64-byte copy guideline. A value snapshot is intentional because a hit can replace an enemy in the same slot. [sim/](sim/) owns combat, progression, route generation, shopping, validation and offline awards. [world.blood](sim/world.blood) defines the fixed 30 Hz state and presentation event queue.
- `npm run web` rebuilds the schema and [upgrade index](upgrades.json) from the Blood declarations, copies fonts and bundles [the browser host](src/main.js) and [homepage](site/home.js). [Game](src/game.js) exposes the same WebAssembly calls to the UI, tests and film recorder.
- The diorama uses articulated meshes, shaders and procedural terrain. See [Pip](src/pip.js), [crew](src/crew.js), [landscapes](src/desert.js), [opponents](src/actors.js) and [Lookout](src/lookout.js). [Art masters](art/) are separate from the playfield. `npm run art` exports the paintings and icon sheets with `cwebp`.
- `npm run verify` compares HTTP bodies, types, WebAssembly and video byte ranges with the checkout. Give it a hosted base URL ending in `/` to check a deployment. GitHub Pages serves the root of `main` with `.nojekyll`.

### Tests and media production

```sh
npx playwright install chromium webkit firefox
npm run test:all
npm run perf
```

The extended suite uses Playwright, WebGL 2, FFmpeg and ffprobe. On macOS it can use installed Google Chrome when the Playwright Chromium binary is absent. Browser video tests require H.264 and AAC support. Run `npm run test:a11y` for just the axe-core scans and accessible name checks. [QA notes](docs/QA.md) describe the controls, saves, layouts, simulation runs and limits of emulation.

`npm run screens` captures the gallery and poster. `npm run film` records the game, mixes the soundtrack and encodes both trailers and the silent press clip. These use FFmpeg with libx264 and AAC, and the gallery uses `cwebp`. The [shot list](tools/takes.mjs) supplies campaign checkpoints earned by the [captain](tools/captain.mjs), inputs and cut frames. [Capture](tools/film.mjs) checks combat takes against a second simulation. [Mix](tools/mix.mjs) uses the committed [narration stem](media/trailer/scout.flac) and game audio. [Edit](tools/edit.mjs) applies the [closing title](media/trailer/title.html) and writes fast-start MP4s. Graphics drivers and encoders can affect rendered pixels and file sizes.

Read the [integration guide](INTEGRATION.md) for public metadata, gallery, audio, video and guide URLs. [Credits and licenses](CREDITS.md) cover production, tools and assets. Original code is [MIT](LICENSE). Original media is offered under [CC BY 4.0](licenses/CC-BY-4.0.txt) to the extent rights permit. Third-party notices apply separately.
