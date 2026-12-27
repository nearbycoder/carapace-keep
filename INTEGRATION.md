# Carapace Keep • Press and collection guide

**Your fortress has six legs.** Steer the gun ring on Pip, the atlas beetle, as he carries the last walking city across the salt. Bank a cannon shot through a pack, graft a mirror lance or grow a garden on the ramparts. Leave one hand free for the rescue line.

- [Home](https://nearbycoder.github.io/carapace-keep/) · [Play or resume](https://nearbycoder.github.io/carapace-keep/play/) · [Public source](https://github.com/nearbycoder/carapace-keep)
- Single-player incremental tower defense. Four acts, 24 crossings, procedural caravans and optional star-tracking challenges. Mouse, touch, keyboard and standard gamepad. Browser-local saves with import and export. WebGL 2 and WebAssembly required.
- The game’s [Blood simulation](https://nearbycoder.github.io/carapace-keep/play/game.wasm) runs locally. Link directly to `play/` for the same save on each visit. Keep the project prefix and trailing slash.

## Data

Read [release.json](https://nearbycoder.github.io/carapace-keep/release.json) and resolve its paths from the manifest URL. The title, slug, tagline, repository, upgrade count, voice name and voice text are literals. The remaining media, play and WASM fields are URL references, including every item in `screenshots`.

```js
const manifest = new URL('https://nearbycoder.github.io/carapace-keep/release.json')
const url = path => new URL(path, manifest).href
const read = async path => {
  const r = await fetch(url(path))
  if (!r.ok) throw Error(String(r.status) + ' ' + path)
  return r.json()
}
const [game, catalog, pairs] = await Promise.all(
  ['release.json', 'upgrades.json', 'guide-pairs.json'].map(read)
)
const play = url(game.play)
const cover = url(game.cover)
const gallery = game.screenshots.map(url)
const byID = new Map(catalog.upgrades.map(u => [u.id, u]))
const combos = pairs.map(p => ({ ...p, grafts: p.ids.map(id => byID.get(id)) }))
```

[upgrades.json](https://nearbycoder.github.io/carapace-keep/upgrades.json) contains `title` and `upgrades`. All 90 entries have a stable numeric `id` from 0 to 89, `branch`, `name` and `description`. Keep ID 0. The [build](tools/schema.mjs) extracts the same text displayed by the forge from [Blood declarations](sim/grafts.blood). Nine separate training tracks with 30 ranks each are outside that count.

[guide-pairs.json](https://nearbycoder.github.io/carapace-keep/guide-pairs.json) is an array of three tips. Each entry has a `name`, two numeric `ids` and a `tip`. The [pair tests](tests/pairs.test.mjs) exercise both effects together. Twin Trunnion and Skipping Stone make a friendly opener. Sap Mortar and Hot Glass set off a reaction. Beacon Chain and Bottled Sun let a rescue ignite a free pulse during the regular cooldown.

## Press assets

| Asset | Use |
| --- | --- |
| [Cover](https://nearbycoder.github.io/carapace-keep/assets/art/cover.webp) | Unlettered 16∶9 illustration. Keep Pip’s horn and towers in view. |
| [Gallery](https://nearbycoder.github.io/carapace-keep/#gallery) | Twelve 1920 × 1080 WebP captures. The first is a giant encounter. For a spoiler-light sequence use `sunspoke`, `forge`, `regent` and `lookout`. |
| [Trailer](https://nearbycoder.github.io/carapace-keep/media/trailer.mp4) · [720p](https://nearbycoder.github.io/carapace-keep/media/trailer-720.mp4) | 54 seconds, 30 fps, H.264 with stereo AAC. Use `trailer` for 1080p and `trailer720` for the lighter mobile edit. |
| [Poster](https://nearbycoder.github.io/carapace-keep/media/poster.webp) · [VTT](https://nearbycoder.github.io/carapace-keep/media/trailer.vtt) · [Transcript](https://nearbycoder.github.io/carapace-keep/media/transcript.txt) | Both versions use the same timing. Use an English captions track and keep a transcript link by the player. |
| [Clean press clip](https://nearbycoder.github.io/carapace-keep/press/gameplay.mp4) | One continuous 7.2-second shot of the moving ring, mines, mirror fire and a giant. 1600 × 900 H.264, 30 fps, 216 frames, silent, no editorial overlays. Take the opening 177 frames for 5.9 seconds. |
| [Nima, scout](https://nearbycoder.github.io/carapace-keep/assets/sound/nima-pip.mp3) | Isolated in-game voice. “That’s Pip. Six legs, two wings, and the last city in the world.” |
| [Ratchet](https://nearbycoder.github.io/carapace-keep/assets/sound/ratchet.mp3) · [Cannon](https://nearbycoder.github.io/carapace-keep/assets/sound/gun.mp3) · [Pip](https://nearbycoder.github.io/carapace-keep/assets/sound/pip.mp3) | Short isolated effects for an edit. |

For a cross-origin player, set `crossorigin="anonymous"` before loading video and track sources. Start playback on a user gesture. [Credits and licenses](CREDITS.md) include the attribution and AI media disclosure. Credit **Carapace Keep by nearbycoder**, link the [source](https://github.com/nearbycoder/carapace-keep) and [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), and note edits.
