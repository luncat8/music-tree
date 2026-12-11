// owns: checks for generation prompts and collected takes
// edit for: prompt coverage, export packs and index mapping
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');
const catalog = require('../js/catalog.js');
const generationPrompts = require('../js/prompts.js');
const { patternScores } = require('../js/audio.js');
const exporter = require('../tools/export-generation-prompts.cjs');
const indexer = require('../tools/build-generated-index.cjs');
const base = path.join(__dirname, '..');
const read = filename => fs.readFileSync(path.join(base, filename), 'utf8');
const slug = /^[a-z0-9]+([-_][a-z0-9]+)*$/;

test('every genre carries one prompt per model, aligned with its study tempo', () => {
	assert.equal(generationPrompts.list.length, catalog.genres.length);
	for (const genre of catalog.genres) {
		const entry = generationPrompts.entry(genre.id);
		assert.ok(entry, `${genre.id}: missing entry`);
		assert.match(genre.id, slug);
		assert.ok(entry.stable.text.length > 120, `${genre.id}: short Stable Audio prompt`);
		assert.ok(entry.yue2.style.length > 40, `${genre.id}: short YuE2 style`);
		assert.match(entry.stable.text, /^TrackType: Music, VocalType: Instrumental/, `${genre.id}: tags`);
		assert.match(entry.stable.text, new RegExp(`${patternScores[genre.id].bpm} BPM`), `${genre.id}: studio tempo`);
		assert.match(entry.yue2.style, new RegExp(`${patternScores[genre.id].bpm} BPM`), `${genre.id}: YuE2 tempo`);
		assert.match(entry.stable.text, /Length: 30 seconds$/, `${genre.id}: length tag`);
		assert.equal(entry.stable.genre_id, genre.id);
	}
});

test('prompt files load as classic scripts before the composer', () => {
	const html = read('index.html');
	const order = ['js/prompts/stable-audio.js', 'js/prompts/yue2.js', 'js/prompts.js', 'generated/index.js', 'js/generated.js'];
	let last = -1;
	for (const name of order) {
		const at = html.indexOf(`<script src="${name}"></script>`);
		assert.ok(at > last, `${name}: script order or tag`);
		last = at;
	}
	assert.ok(html.indexOf('js/generated.js') < html.indexOf('js/main.js'));
	const context = vm.createContext({});
	for (const name of order.slice(0, 3)) vm.runInContext(read(name), context, { filename: name });
	const loaded = vm.runInContext('generationPrompts.list.length', context);
	assert.equal(loaded, catalog.genres.length, 'browser scope composes prompts');
});

test('the generated tab lists takes per model and flips between models', () => {
	const view = Object.create(require('../js/generated.js'));
	view.prompts = generationPrompts;
	view.model = 'stable-audio';
	view.takes = (id, model) => model === 'stable-audio'
		? [{ genre_id: id, model, take: 1, seed: 4100, checkpoint: 'stable_audio_3_medium.safetensors', src: 'generated/001-blues/stable-audio/main/take-1.flac' }]
		: [{ genre_id: id, model, take: 1, seed: 42, checkpoint: 'yue2_3b_int8_convrot.safetensors', src: 'generated/001-blues/yue2/main/take-1.opus' }];
	const html = view.render(catalog.get('blues'));
	assert.match(html, /data-model="stable-audio" aria-pressed="true"/);
	assert.match(html, /data-model="yue2" aria-pressed="false"/);
	assert.match(html, /TrackType: Music, VocalType: Instrumental/);
	assert.match(html, /stable-audio\/main\/take-1\.flac/);
	assert.match(html, /yue2\/main\/take-1\.opus/);
	assert.match(html, /Take 1 across models/);
	const empty = Object.assign(Object.create(require('../js/generated.js')), { prompts: generationPrompts, model: 'yue2', takes: () => [] });
	assert.match(empty.render(catalog.get('ska')), /No YuE2 takes/);
	assert.match(empty.render(catalog.get('ska')), /English, ska, instrumental/);
});

test('the model switch survives a click and keeps the chosen model', () => {
	const listeners = [];
	const page = { innerHTML: '', addEventListener: (type, fn) => listeners.push([type, fn]) };
	global.$ = id => id === 'profile-page' ? page : null;
	const view = Object.create(require('../js/generated.js'));
	view.prompts = generationPrompts;
	const takes = (id, model) => [{ genre_id: id, model, take: 1, seed: 1, checkpoint: 'x', src: `${model}/${id}/take-1.opus` }];
	view.takes = takes;
	view.init({}, generationPrompts);
	page.innerHTML = view.render(catalog.get('dub'));
	assert.match(page.innerHTML, /data-model="stable-audio" aria-pressed="true"/);
	const [type, handler] = listeners[0];
	assert.equal(type, 'click');
	handler({ target: { closest: () => ({ dataset: { model: 'yue2' } }) } });
	assert.equal(view.model, 'yue2');
	assert.match(page.innerHTML, /data-model="yue2" aria-pressed="true"/);
	assert.match(page.innerHTML, /English, dub, instrumental/);
	delete global.$;
});

test('export writes packs the batch generator validates', () => {
	const rows = exporter.entries();
	assert.equal(rows.length, catalog.genres.length);
	const yue2 = exporter.yue2Pack(rows.slice(0, 2));
	assert.deepEqual(Object.keys(yue2), ['samples']);
	for (const sample of yue2.samples) {
		assert.match(sample.genre_id, slug);
		assert.match(sample.sample_id, slug);
		assert.ok(sample.style.trim());
		assert.equal(typeof sample.lyrics, 'string');
	}
	const stable = exporter.stablePack(rows.slice(0, 2));
	assert.deepEqual(Object.keys(stable), ['aim', 'armed', 'launch', 'fly']);
	for (const cue of stable.aim) {
		assert.match(cue.id, slug);
		assert.equal(typeof cue.seconds, 'number');
		assert.equal(cue.steps, 8);
	}
	const unified = exporter.unifiedPack(rows.slice(0, 1)).samples[0];
	assert.equal(unified.bpm, patternScores[rows[0].genre.id].bpm);
	assert.ok(unified.stable.text && unified.yue2.style);
});

test('collected takes land in the genre folder and keep their sidecar provenance', t => {
	const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'atlas-takes-'));
	t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
	const write = (rel, meta) => {
		const file = path.join(dir, rel);
		fs.mkdirSync(path.dirname(file), { recursive: true });
		fs.writeFileSync(file.slice(0, -'.json'.length), 'audio');
		fs.writeFileSync(file, JSON.stringify(meta));
	};
	write('blues/audio_yue2_text2music_api/yue2/take-1.opus.json',
		{ genre_id: 'blues', sample_id: 'main', workflow: 'audio_yue2_text2music_api', checkpoint: 'yue2_3b_int8_convrot.safetensors', seed: 42, take: 1, style: 'English, Delta blues' });
	write('ska/audio_stable_audio_3_medium_api/run/take-1.opus.json',
		{ cue: 'aim', sample_id: 'ska-main', workflow: 'audio_stable_audio_3_medium_api', checkpoint: 'stable_audio_3_medium.safetensors', seed: 4100, take: 1, text: 'TrackType: Music' });
	fs.writeFileSync(path.join(dir, 'blues/notes.json'), '{"genre_id":"blues"}');
	const out = fs.mkdtempSync(path.join(os.tmpdir(), 'atlas-out-'));
	t.after(() => fs.rmSync(out, { recursive: true, force: true }));
	const takes = indexer.collect(dir, out);
	assert.equal(takes.length, 2);
	assert.deepEqual(takes.map(take => take.genre_id).sort(), ['blues', 'ska']);
	assert.deepEqual(takes.map(take => take.model).sort(), ['stable-audio', 'yue2']);
	const blues = takes.find(take => take.genre_id === 'blues');
	const expected = path.join(path.basename(out), '001-blues/yue2/main/take-1.opus').split(path.sep).join('/');
	assert.equal(blues.src, expected);
	assert.ok(fs.existsSync(path.join(out, '001-blues/yue2/main/take-1.opus')), 'copy target');
	const ska = takes.find(take => take.genre_id === 'ska');
	assert.equal(ska.sample_id, 'main');
	assert.equal(ska.model, 'stable-audio');
});
