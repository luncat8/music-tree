# AGENTS.md

## style

- use one tab for indentation; LF line endings.
- avoid deep nesting and long if-else chains; flatten with early returns, helpers or flat tables.
- avoid duplication.
- keep hot-path allocations out: preallocate buffers and scratch objects; mutate them in place. No new arrays, objects, closures or string concatenation per frame. These are guidelines; use judgment.
- comments explain decisions, not actions. 0–2 per function is normal; restructure instead of stacking comments.
- no banners, commented-out code or TODOs in code; put deferred work in plans or findings.

good:
	// 2x step: halves samples, still >60fps (plan 0.2.1, log 11-02)
not good:
	// increment i
	// loop over items

- no legacy support, outdated browsers, leftovers or protection for unreal edge cases; keep architecture clean.

good:
obj.action(obj.data)
obj.data.action()

not good:
getObj().data().action()

## runtime

- file:// friendly, classic <script> tags, no modules, no build.
- guard module.exports so files also run under node.
- no external runtime dependencies: vendor scripts and fonts locally; optional reference `<a>` links open externally and never fetch on load.

## architecture

- index.html defines script load order. plain top-level globals, no per-file IIFE, no modules.
- one composer file owns root, $, shared objects and the boot tail. it implements nothing.
- feature files own their state and DOM refs. never reach into another file's internals.
- shared code gets a named owner. no junk drawers: no state.js, utils.js, misc.js, common.js.
- no definition-time cross-file reads: other files' code is called from inside functions only.
- top-level names must not collide with index.html ids (window[id] binding). check before adding any global. on collision: rename the newer binding; collision patterns -> findings.

## files

- every source file starts with a 1-2 line header:
	// owns: input handling and rebinding
	// edit for: key maps, bind changes
- relevance is decided from head -12. never read a full file just to learn what it is.

- keep this map updated when ownership changes:
	index.html — document landmarks, SVG symbols and classic script order.
	js/main.js — boot, shared root and selection wiring only.
	js/catalog.js — genre graph composer, family metadata, instrument and Wikipedia slugs.
	js/lineages/*.js — editorial records, one file per family, each numbered in archive order.
	js/marks.js — shared inline icon references and family swatches.
	js/map.js — node layout, branch and influence links, filter and camera.
	js/profile.js — genre file, lineage links, reference links, rhythm grid and transport display.
	js/scores.js — original two-bar pattern scores and drum helpers.
	js/audio.js — Web Audio scheduling, synthesis and cancellation.
	js/prompts/*.js — generation prompts, one file per audio model, all 61 genres.
	js/prompts.js, js/generated.js — prompt composer and Generated tab.
	generated/index.js — collected takes index, written by tools/build-generated-index.cjs.
	js/library.js — page navigation, index, keyboard search and field guide.
	styles/atlas.css, explorer.css, library.css — page shell, workspace and browsing respectively.
	experiments/*.test.cjs — offline assets, graph, lineage, map geometry, references, studies, prompts and integration checks.
	tools/*.cjs — prompt export and take index builder, never loaded by the page.
	plan-deferred.md — deferred and low-priority feature directions.
- new code goes to its owner, never appended "because the file is already there". no owner exists -> new file + header + map entry.
- file > ~500 lines = defect. split by feature within the same plan.
- moves are pure moves: contiguous ranges, snap to enclosing declarations, no behavior change.
- refactor or dedup mixed into a move = defect. separate plan, record the idea as a finding.

- findings-pitfalls-skills.md — notes and pitfalls for LLM agents. write here if found a good way to do something.
- archive/ — implemented plans, worklogs.

## plans

- plan*.md is NOT the implementation log. final plan = standalone design artifact, written as if implemented today: no references to chat, to what was tried, or to what was done. usable for a fork or reimplementation.
- plan numbers (0.1, gui.1) identify subjects, not version or execution order. ok to continue old numbers by subject and implement in any useful order.
- drafts (0.1.x-draft.md) — human thoughts about goals and design. user prompts may be stored as drafts to keep a reference of the global task.

## worklogs

- worklog = index + evidence, not a diary. it has two future readers: the agent bisecting a regression into this change, and whoever forks or reimplements.
- worklog is named after its plan: archive/0.1.0-plan.md -> archive/0.1.0-worklog.md.
- entry <= 15 lines:
	plan id
	changed: file + nature (move/feature/fix), one line each
	validation: what ran, result, key numbers
	decisions and why — the only part anyone rereads
	pitfalls: one line here, full note in findings
	next step suggestion
- never record: plan restatement, attempt narrative, code walkthrough. git already has the diff.
- placement of process text:
	archive/ — how it was done
	findings — reusable lessons
	README — how to run only, <=10 lines, changes only when run instructions change
	in-game help / tooltips — written as if the product shipped today
- dev-process text anywhere else (README, in-game help, UI, tooltips) = defect.
- "we added a button to sum a and b" never exists outside archive/.

## experiments

- experiments/ — node measurement scripts, never loaded by the page.
- logs are machine format: fixed keys, fixed units, one line per metric.
	fps_pre=58 fps_post=61 step=2x plan=0.2.1
	a log a human must parse is a defect.
- comparison = a ~15-line node script: diff two logs by key, flag |delta| > 5%. conclusion (1 sentence + numbers) -> findings, raw stays in logs.
- keep only runs that produced a decision. prune the rest when the plan closes.

## validation

- scope = blast radius of the change. never "run everything to be safe".
	L0	node --check on touched files. every edit batch. seconds.
	L1	targeted smoke of the touched area (dom_smoke etc.). after a behavior change or a code move.
	L2	full suite + manual pass list. plan completion, handoff, or shared/boot files touched (index.html, load order, composer).
- leaf file touched -> L1 max. shared/boot touched -> L2.
- previous stage's validation stands until something it covers changes. no reruns to feel safe.
- batch checks at checkpoints, never per file inside one move. full tests after every work = CPU defect.
- manual pass list (what to verify by hand: look, sound, feel) lives in the plan.
- one file per commit (bisectable).

## workflow

- start work with review of the previous task: it was done by another agent and you can find a better way or real issues.
- same review polices compliance — comment budget, worklog format, placement. fix in place, one line in your own worklog. no test reruns: previous stage already validated it, rerun only what your fix itself touches.
- review the next step plan. improve it only with a concrete reason, then implement.
- record steps and validation in `archive/*-worklog.md` per `## worklogs`.
- end the job with a next step suggestion.

## sandbox

- git push returns "Invalid username or token" is ok, no need to investigate or report - i will apply manually

## current workstream

- The atlas follows 61 genres from six starting points: Blues, Jazz, Mento, Country, Son cubano and Danzón. Jazz covers Swing, Bebop, Cool jazz, Hard bop, Modal jazz, Soul jazz and Fusion; Rock extends into Post-punk, Shoegaze, Thrash metal and Doom metal; R&B/electronic spans Acid/Deep house, UK garage, 2-step, Dubstep, Trance, Boom bap and Neo-soul; Blues includes Boogie-woogie and Chicago blues. Each filter keeps its family and primary ancestors; tabs persist across genres, and sound diagrams show each study’s kicks and snares. Genre plates are deferred and instrument imagery is low priority (`plan-deferred.md`). Preserve keyboard access, local assets and gesture-initiated audio.
- `node --test experiments/*.test.cjs` checks offline assets, graph and lineage integrity, archive numbering, references, studies, rhythm grids, prompt coverage and integration.
- Records live in `js/lineages/*.js`, one per family, each carrying its `file` slot. Append a branch there; `js/catalog.js` only composes and never holds records.
- Prompts live per model in `js/prompts/`: Stable Audio tagged prose with `Length: N seconds` matching `seconds`, YuE2 language-first comma style with `instrumental, no vocals` and empty lyrics, ACE Music Flash instrumental captions with empty lyrics and `duration` seconds. All cover 61 ids at study BPM; `js/prompts.js` composes, `tools/export-generation-prompts.cjs` exports packs, and null rows stay tolerated.
- Takes arrive in `generated/<NNN>-<id>/<model>/<sample>/take-N.ext` (audio git-ignored, index from `tools/build-generated-index.cjs --src <dir>`); the Generated tab keeps the model fixed across genres and pairs take 1 across models.
- Map columns and headings derive from catalog depth. Cards fit the column gaps and row spacing; a long label shrinks to its card rather than wrapping, so card height stays fixed. Keep camera viewport bounds separate from the minimum-width plane so new columns stay readable.

## housekeeping

- this file is editable law: a rule that produced a bad outcome gets fixed in place, never worked around.
- prune dead rules when a plan closes. target < 150 lines — the "don't waste context" rule applies to this file itself.
