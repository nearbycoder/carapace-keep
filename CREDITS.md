# Carapace Keep • Credits

An original game by [nearbycoder](https://github.com/nearbycoder) with OpenAI Codex. Design, writing, art direction, gameplay, modeling, animation, sound editing, web production and film editing were developed together for this release.

**Nima** is the scout and our narrator. **Oren** tends the forge. **Pip** carries everyone home.

## Art and animation

The [concept, cover, portraits, map, ending, lettering and icon sheets](art/) were generated for Carapace Keep with OpenAI ImageGen. The [art prompts](art/prompts.json) and [WebP exporter](tools/art.mjs) are included. Pip’s city, joints, shell, wings, crew, attackers and terrain are original procedural 3D work in [the game source](src/). The twelve [gallery images](media/screens/) and [poster](media/poster.webp) are captures of the running game, including its Lookout camera.

The OpenGame Game UI Database supplied visual references for spacing, reading order and interaction. These include [Drummers of the Thirst Road](https://opengame.io/gui?set=drummers-of-the-thirst-road&screen=drummers-of-the-thirst-road), [Floating Forge Crossing](https://opengame.io/gui?set=floating-forge-crossing&screen=illustrated-sepia-sky-chart-map), [Kitebreak Defense](https://opengame.io/gui?set=kitebreak-defense&screen=starry-violet-primary-knowledge-skill-tree), [Echoverse Social](https://opengame.io/gui?set=echoverse-social&screen=handheld-vr-photo-camera), [Aqueduct Gambit](https://opengame.io/gui?set=aqueduct-gambit&screen=painted-ink-wash-skyship-emblem-title-splash), [Bronze Edict](https://opengame.io/gui?set=bronze-edict-iron-law&screen=banner-and-heraldry-character-creator) [River Scribe](https://opengame.io/gui?set=river-scribe&screen=main-menu), [Schoolyard Footrace](https://opengame.io/gui?set=schoolyard-footrace&screen=main-menu) and [Pulseweave](https://opengame.io/gui?set=pulseweave-beat-grid&screen=challenge-progression-track). All shipped interface artwork and footage were produced for Carapace Keep.

## Music, voices and effects

The original instrumental score, character voices, narration and foley were generated with the OpenAI Sound plugin. Nima and Oren are fictional roles with distinct synthetic voices. No real person was requested as an imitation. The parts were auditioned, selected, trimmed, leveled and mixed for this game.

| Piece | In the game |
| --- | --- |
| [Six Footfalls](assets/sound/march.mp3) | The march across the dunes |
| [Crown of Thorns](assets/sound/tempest.mp3) | Giants, danger and trailer score |
| [Silt and Starlight](assets/sound/watering-hole.mp3) | Watering holes and quiet moments |

The [sound briefs and scripts](art/sound.json), [cut list](tools/audio.mjs), [in-game captions](src/voices.js), [playback mixer](src/sound.js) and [narration stem](media/trailer/scout.flac) document the work. The [40 game tracks and clips](assets/sound/) are the available masters for remixes and film builds. The optional cut-list script describes how these edits were made from uncut session WAVs. The public source omits private session files, model identifiers for voices and continuation data.

The [gameplay trailer](media/trailer.mp4) and [silent press clip](press/gameplay.mp4) were captured in the browser from playable saves with the same simulator, cameras and controls available to players. The [edit](tools/edit.mjs) adds the closing title over a moving shot. [Timed English captions](media/trailer.vtt) and a [descriptive transcript](media/transcript.txt) accompany both trailer resolutions.

## Reuse

Original program code and documentation © 2026 nearbycoder, released under the [MIT License](LICENSE).

To the extent nearbycoder holds applicable rights, the original artwork, game audio, story, films, captions and screenshots are licensed under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/) ([license text](licenses/CC-BY-4.0.txt)). Please credit the game, link the source and license, and say if you changed the material. A suggested credit follows.

> [Carapace Keep](https://github.com/nearbycoder/carapace-keep) by nearbycoder, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Illustrations and sound include AI-generated material.

The grant covers only rights available to grant. It makes no claim of exclusive rights in model output, public-domain elements or third-party material. See the [OpenAI Terms of Use](https://openai.com/policies/terms-of-use/) for information about generated output.

## Third-party software and type

- [Three.js](https://threejs.org/), © 2010–2026 three.js authors. The game bundle includes this [MIT-licensed library](assets/THREE-LICENSE.txt).
- [Blood](https://blood-lang.org/) 0.0.24, © 2026 Anomaly. See the [MIT license](licenses/blood/LICENSE), [third-party notices](licenses/blood/THIRD-PARTY-NOTICES.md) and [Unicode notice](licenses/blood/UNICODE-LICENSE.txt).
- Local Latin WOFF2 files from [Fontsource](https://fontsource.org/) retain their SIL Open Font License 1.1 notices. [Cinzel](assets/fonts/cinzel-OFL.txt) © 2020 The Cinzel Project Authors, [Alegreya](assets/fonts/alegreya-OFL.txt) © 2011 The Alegreya Project Authors, [Barlow Semi Condensed](assets/fonts/barlow-semi-condensed-OFL.txt) © 2017 The Barlow Project Authors and [Nunito Sans](assets/fonts/nunito-sans-OFL.txt) © 2016 The Nunito Sans Project Authors.
- Build and test tools include Node.js, npm, esbuild, Playwright, LLVM, lld, libwebp and FFmpeg with libx264. The repository includes lockfiles and build scripts. Install the tools separately under their respective licenses.

[Play](https://nearbycoder.github.io/carapace-keep/play/) · [Support the project](https://buymeacoffee.com/nearbycoder)
