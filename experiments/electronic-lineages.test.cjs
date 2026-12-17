// owns: checks for the expanded electronic dance branch and its prompt packs
// edit for: acid house, deep house, UK garage, 2-step garage and trance coverage
const test = require('node:test');
const assert = require('node:assert/strict');
const catalog = require('../js/catalog.js');
const generationPrompts = require('../js/prompts.js');
const { patternScores, patternDrums } = require('../js/audio.js');
const map = require('../js/map.js');
const ids = ['acidhouse', 'deephouse', 'ukgarage', 'twostep', 'trance'];

test('electronic dance styles extend house and techno without changing existing file numbers', () => {
	const genres = ids.map(id => catalog.get(id));
	assert.equal(catalog.genres.length, 61);
	assert.deepEqual(genres.map(genre => catalog.number(genre)), ['045', '046', '047', '048', '049']);
	assert.deepEqual(genres.map(genre => genre.parent), ['house', 'house', 'house', 'ukgarage', 'techno']);
	assert.ok(genres.every(genre => genre.family === 'rhythm'));
	assert.deepEqual(catalog.get('deephouse').influences.map(([id]) => id), ['jazz', 'soul']);
	assert.deepEqual(catalog.get('trance').influences.map(([id]) => id), ['house']);
	assert.equal(catalog.search('acid')[0], catalog.get('acidhouse'));
	assert.equal(catalog.search('UKG')[0], catalog.get('ukgarage'));
	assert.equal(catalog.search('two step garage')[0], catalog.get('twostep'));
	assert.ok(catalog.childrenOf('ukgarage').includes(catalog.get('twostep')));

	const nodes = catalog.genres.map(genre => ({ genre, visible: true }));
	const byId = new Map(nodes.map(node => [node.genre.id, node]));
	for (const node of nodes) node.parent = byId.get(node.genre.parent);
	const view = Object.assign(Object.create(map), { branch: 'rhythm', nodes });
	view.markVisible();
	assert.ok(ids.every(id => byId.get(id).visible), 'the R&B branch filter retains every new style');
});

test('each new style has distinct model-aware prompts at the study tempo', () => {
	const signature = { acidhouse: '303', deephouse: 'seventh', ukgarage: 'shuffl', twostep: 'syncopated', trance: 'arpeggiated' };
	for (const id of ids) {
		const entry = generationPrompts.entry(id);
		const tempo = `${patternScores[id].bpm} BPM`;
		assert.ok(entry, `${id}: prompt entry`);
		assert.equal(entry.stable.seconds, 30);
		assert.equal(entry.stable.steps, 8);
		assert.match(entry.stable.text, /^TrackType: Music, VocalType: Instrumental/);
		assert.ok(entry.stable.text.endsWith('Length: 30 seconds'));
		assert.ok(entry.stable.text.includes(tempo));
		assert.match(entry.yue2.style, /^English, /);
		assert.equal(entry.yue2.lyrics, '');
		assert.ok(entry.yue2.style.includes(tempo));
		assert.ok(entry.ace.caption.startsWith('Instrumental '));
		assert.equal(entry.ace.duration, 30);
		assert.equal(entry.ace.lyrics, '');
		assert.ok(entry.ace.caption.includes(tempo));
		for (const text of [entry.stable.text, entry.yue2.style, entry.ace.caption]) {
			assert.ok(text.toLowerCase().includes(signature[id]), `${id}: missing ${signature[id]} cue`);
		}
	}
});

test('the two garage studies teach different kick placements', () => {
	assert.equal(patternScores.ukgarage.bpm, 132);
	assert.equal(patternScores.twostep.bpm, 132);
	assert.deepEqual(patternDrums(patternScores.ukgarage).kicks, [0, 1.5, 2, 4, 5.5, 6]);
	assert.deepEqual(patternDrums(patternScores.twostep).kicks, [0, 2.5, 4.5, 6.5]);
	assert.notDeepEqual(patternDrums(patternScores.ukgarage).kicks, patternDrums(patternScores.twostep).kicks);
});
