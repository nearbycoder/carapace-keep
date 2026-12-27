# Release checks

These measurements describe a local macOS release test. The game, replays and browser recorder all use the freestanding WebAssembly built from [the Blood sources](../sim/). No accounts, network rewards or server clocks are involved.

## Pacing

[The captain](../tools/captain.mjs) issues player commands, buys with earned brass and follows one of four priorities. Bastion invests in a tough shell and guns, Pinion turns constantly, Swarm invests in living systems and Convoy, and Casual leans on the helm and does little manual intervention. The escort still needs attention.

`npm run test:soak` runs the four strategies against seeds 428, 31415, 337047 and 5117 on each of three difficulties. Each of the 48 runs continues to crossing 36. Values are ranges for 16 runs per row, in simulated time at 1×. Planning, reading and shopping time are excluded. The first credited hit came at 0.4 seconds in every run.

| Mode | First purchase | Helm | Campaign | Retries through 36 | Grafts at finale | All 90 by crossing |
| --- | --- | --- | --- | --- | --- | --- |
| Standard | 15–19 s | 38–47 s | 26m 30s–30m 04s | 0–1 | 58–69 | 29–33 |
| Gentle | 15–19 s | 38–47 s | 25m 36s–28m 12s | 0 | 57–70 | 30–34 |
| Peril | 15–20 s | 39–47 s | 27m 08s–34m 56s | 0–5 | 59–77 | 29–33 |

All 48 saved nine caravans. A [separate test](../tests/journey.test.mjs) sends the same build into the escort twice. Ignoring the signals loses. Casting the line brings all nine home. Human play times will vary.

A further 24 runs continue to crossing 94 with and without Star Watch. This suite checked 53,048 mid-combat restores and 2,256 full refunds in duplicate simulations. The night captains earned all three finishes. The log is written to `.work/qa/soak.json`.

`npm run test:road` takes seed 271828 from the first cannon through the logbook limit. This Standard run trained all nine tracks to rank 30 by crossing 429 on earned brass alone. It completed crossing 9,999 in 20,359,879 simulation ticks. It validated each well, checked mid-combat states and serialized, decoded and compared 101 saves, including the terminal refund. It also rejected both road choices at the end of the book. This is one long run, independent of the 48-run benchmark.

[A further stress test](../tests/refits.mjs) deliberately changes its mind about aiming, difficulty and weapons mid-fight. Across 1,056 crossings it exercised 12,522 refits, 180 full rebuilds, 337 restores and 71,231 checks of the simulation state.

## Game rules and saves

`npm test` covers simulation, saves, catalogs, combinations and the release manifest.

- [Grafts](../tests/grafts.test.mjs) walks through all 90 named nodes and nine training tracks. Each has a paired simulation with and without the purchase. A price or ownership change alone cannot pass. Other checks cover stat previews, every socket and weapon combination, prerequisites, rising training prices, bulk quotes and refunds.
- [Combinations](../tests/pairs.test.mjs) buys both upgrades together and observes extra bounces from both cannons, a beam detonating sap, and a burning rescue pulse while the normal pulse cools.
- [Campaign](../tests/journey.test.mjs) and [Star Watch](../tests/watch.test.mjs) cover directional counters, three body types, outposts, defeat and repair, the ending, route determinism, charters, stars, daylight retries and earned lacquer.
- [Save tests](../tests/save.test.mjs) exercise corrupted and truncated files, validation, rollback, cap enforcement, clock reversal, storage failure, conflicting tabs, archive replacement and deterministic continuation. The checksum detects accidental changes. Local single-player saves are editable by their owner.
- [Release tests](../tests/release.test.mjs) check URLs, assets, captions, documentation, notices, guide identifiers and the exclusion of repeatable ranks from the named count. `npm run verify` serves the project on an ephemeral local port and checks byte identity, content types, WebAssembly startup, release counts and MP4 range requests. Pass the production URL as an argument to use the same checks against Pages.

## Browser runs

`npm run test:browser` drives the release bundle. The end-to-end campaigns start fresh and proceed through shopping, route decisions, three giants, the escort, the ending, credits and the first procedural crossing. Each profile uses its own input path.

| Profile | Browser on the test Mac | CSS viewport |
| --- | --- | --- |
| Mouse | Chrome | 1366 × 768 |
| Keyboard | Firefox | 1280 × 720 |
| Touch phone | Chrome | 390 × 844 |
| Touch tablet | WebKit | 810 × 1080 |
| Standard gamepad | Chrome | 1536 × 864 |

[These campaigns](../tests/controls.mjs) accelerate the animation clock, use light graphics and select 2× speed. They read the ordinary autosave to plan purchases. The automation sends pointer or keyboard events, or supplies a simulated standard controller through the Gamepad API. The game bundle contains no such harness.

[Lifecycle and sound](../tests/browser.mjs) cover controller disconnect, pause, reconnect, keyboard takeover, touch aiming and scrolling, audio unlock and ducking, independent gains, mute, visibility, export, invalid and valid imports, restore and reload. On Chromium, a forced WebGL context loss also checks that the game pauses, saves, renders a nonblank frame after recovery and resumes the same fight. [Photo checks](../tests/lookout.mjs) include the crew, clean view, camera movement and full-resolution PNG download without advancing combat. [Site tests](../tests/site.mjs) cover the launcher, fruit, music, voice sampler, gallery, build selector, both movie resolutions, captions, seeking, pause, completion and resume. The launcher also takes controller input after pointer use.

`npm run test:layout` checks 18 game viewports from 320 × 568 to 1920 × 1080 in portrait and landscape, plus 21 site sizes through 2560 × 1440 for the homepage and both viewers. The long-route suite reuses a real save from crossing 9,998 to check large numbers, the map, training, shell and forge at ten more sizes. All three engines run these checks.

[`npm run test:a11y`](../tests/accessibility.mjs) runs axe-core 4.14.1 with its default rules and the label-in-name rule explicitly enabled. Each engine visits 41 states at 1280 × 800, 390 × 844 and 320 × 568. The 369 scans reported no violations. The test also reads browser accessibility snapshots for the music toggle, captions, speed, crossing, wave or escort count and brass balance. It checks the landing page, player, gallery, combat, forge, pause screens, Lookout, finale and Star Watch. Automated checks cover a subset of accessibility concerns. They do not establish WCAG conformance or replace testing with assistive technology.

`npm run perf` measures native animation callbacks after a warm-up. A sample of 150 frame intervals per scene and engine averaged 60 Hz on this Mac with 95th percentile intervals of 16.7–19 ms across the opening, a giant fight, the bridge in light graphics and a night crossing. These figures describe browser scheduling on this machine only.

Test software included Node.js 26.14.0, Playwright 1.66.1, Chrome 159, WebKit 27.2, Firefox 162 and FFmpeg 9.1. Viewport, touch and controller tests are emulated on a desktop. Physical phones, tablets, controllers, mobile browser chrome, thermal throttling and platform-specific file pickers still merit real-device checks.

### Terrain visibility

`npm run test:sightlines` samples the campaign every 17 simulation ticks at the wide and portrait camera scales. It casts rays from the projected centers of 22,566 attackers toward the camera. Of these positions, 1,119 would be obscured by foreground scenery. All 1,119 fell inside the fully open portion of a live cutaway. The test also checks that the Lookout camera disables the cutouts. This geometry check is supplemented by comparing browser captures of obscured units before and after the change.

## Media

`npm run test:media` decodes both trailers, the press clip, the 40 gameplay audio files and the narration stem. The trailers are 1,620 frames at 30 fps. Both mixes measured approximately −16.2 LUFS integrated and −2.1 dB true peak after AAC encoding. The silent clip has 216 frames with motion and no black frames. The 23 WebVTT cues fit the edit and are checked against the spoken transcript. The original clips, assembled trailer and a browser gameplay mix were also auditioned.

See [the build instructions](../README.md) and [integration guide](../INTEGRATION.md) for reproduction and delivery.
