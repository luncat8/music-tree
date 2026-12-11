## Prompts — one file per model, all 44 genres

Grounded in each model's own guidance: Stability's `docs/guides/prompting.md` (AudioSparx tags, music section) and the YuE2 prompting rules in your generator repo's skill docs, plus community guides on YuE2's language-first ordering.

- `js/prompts/stable-audio.js` — tagged prose, 30 s / 8 steps:
  `TrackType: Music, VocalType: Instrumental, Genre: Dub, Genre: Reggae, Instruments: Electric bass, Drums, Electric guitar, Tape echo. A dub version at 76 BPM built from a reggae backing track. … Length: 30 seconds`
- `js/prompts/yue2.js` — compact comma line, empty lyrics (the only instrumental path):
  `English, dub, instrumental, no vocals, electric bass, drums, electric guitar, tape echo, spacious echo mix, 76 BPM`

Every prompt is derived from the record (`shift`, `core`/`optional`, `techniques`, `traits`, `date`/`place`) with `patternScores[id].bpm` as the shared tempo anchor, so prompt and two-bar study agree. No artist names inside prompts — those stay in Listening.

`js/prompts.js` composes both into `generationPrompts` (`get(id, model)`, `entry(id)`), tolerant of a missing model row.

## Generator packs

```sh
node tools/export-generation-prompts.cjs --model unified            # bpm + both blocks, 44 rows
node tools/export-generation-prompts.cjs --model yue2 --out yue2.json
node tools/export-generation-prompts.cjs --model stable-audio --genre blues,dub
```

## Plan for the other repo (open in viewer)

`archive/0.3.1-plan.md` — self-contained for that agent: a new `prompt_js.py` (Node subprocess on the `module.exports` guard, no new Python deps), `music.py` branches for composed/flat files, model-specific `supports()` for music packs, sidecars gaining `genre_id`, gallery cards with a model switch, four new tests, README lines, and the exact CLI runs with `--seed 4100 --variants 2` so both models share the seed.

## Where results land in the tree

`generated/<NNN>-<id>/<model>/<sample>/take-N.ext` — archive number first so folder order matches the atlas; audio git-ignored, `generated/index.js` committed.

```sh
node tools/build-generated-index.cjs --src ../image-batch-generator-comfyui/output/music-tree
```

Each genre file gains a **Generated** tab: model switch (persists across genres), the exact prompt text used, a player per take with seed/checkpoint, and the other model's take 1 for one-click comparison. Preview is running on port 8000 — pick a genre, open Generated.

Tests: 6 new checks in `experiments/generation.test.cjs`; suite is 32 pass with the single pre-existing failure (`assets/type/space-grotesk.woff2` is absent from this checkout and fails on the untouched baseline too). Design notes are in `archive/0.3.0-plan.md` and `archive/0.3.0-worklog.md`.