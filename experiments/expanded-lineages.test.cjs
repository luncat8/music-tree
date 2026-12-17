// owns: checks for files 050–061 across jazz, rock, R&B and blues lineages
// edit for: lineage slots, cross-family arcs, drum studies and prompt cues
const test = require('node:test');
const assert = require('node:assert/strict');
const catalog = require('../js/catalog.js');
const generationPrompts = require('../js/prompts.js');
const { patternScores, patternDrums } = require('../js/audio.js');
const map = require('../js/map.js');

const specs = [
	['050', 'cooljazz', 'jazz', 'bebop', ['swing']],
	['051', 'hardbop', 'jazz', 'bebop', ['blues', 'rhythm']],
	['052', 'modaljazz', 'jazz', 'bebop', ['cooljazz']],
	['053', 'souljazz', 'jazz', 'hardbop', ['soul']],
	['054', 'postpunk', 'rock', 'punk', ['dub']],
	['055', 'shoegaze', 'rock', 'altrock', ['psyc', 'postpunk']],
	['056', 'thrash', 'rock', 'metal', ['punk']],
	['057', 'doom', 'rock', 'metal', ['psyc']],
	['058', 'dubstep', 'rhythm', 'twostep', ['dub', 'jungle']],
	['059', 'boombap', 'rhythm', 'hiphop', ['jazz']],
	['060', 'neosoul', 'rhythm', 'soul', ['hiphop', 'jazz']],
	['061', 'boogiewoogie', 'blues', 'blues', []]
];

test('files 050–061 attach to their expected families, parents and influences', () => {
	assert.equal(catalog.genres.length, 61);
	for (const [number, id, family, parent, influences] of specs) {
		const genre = catalog.get(id);
		assert.ok(genre, `missing ${id}`);
		assert.equal(catalog.number(genre), number, id);
		assert.equal(genre.family, family, id);
		assert.equal(genre.parent, parent, id);
		assert.deepEqual(genre.influences.map(([source]) => source), influences, id);
	}
	assert.equal(catalog.search('post punk')[0].id, 'postpunk');
	assert.equal(catalog.search('boom-bap')[0].id, 'boombap');
	assert.equal(catalog.search('neo soul')[0].id, 'neosoul');
	assert.equal(catalog.search('barrelhouse piano')[0].id, 'boogiewoogie');
	assert.equal(catalog.search('thrash')[0].id, 'thrash');
	assert.equal(catalog.search('doom')[0].id, 'doom');
	assert.equal(catalog.search('Midnight Request Line')[0].id, 'dubstep');
	assert.equal(catalog.search('Only Shallow')[0].id, 'shoegaze');

	for (const family of ['jazz', 'rock', 'rhythm', 'blues']) {
		const nodes = catalog.genres.map(genre => ({ genre, visible: true }));
		const byId = new Map(nodes.map(node => [node.genre.id, node]));
		for (const node of nodes) node.parent = byId.get(node.genre.parent);
		const view = Object.assign(Object.create(map), { branch: family, nodes });
		view.markVisible();
		for (const [, id, own] of specs) {
			if (own === family) assert.ok(byId.get(id).visible, `${family} filter keeps ${id}`);
		}
	}
});

test('new studies distinguish half-time, double-kick, swung and eight-to-the-bar feels', () => {
	assert.deepEqual(patternDrums(patternScores.dubstep).snares, [2, 6]);
	assert.equal(patternScores.dubstep.bpm, 140);
	assert.deepEqual(patternDrums(patternScores.doom).snares, [2, 6]);
	assert.ok(patternScores.doom.bpm < patternScores.metal.bpm);
	assert.ok(patternScores.thrash.bpm > patternScores.metal.bpm);
	assert.deepEqual(patternDrums(patternScores.thrash).kicks, [0, .5, 2, 2.5, 4, 4.5, 6, 6.5]);
	assert.notDeepEqual(patternDrums(patternScores.dubstep), patternDrums(patternScores.twostep));
	assert.ok(patternScores.boogiewoogie.bass.every(Boolean), 'boogie-woogie bass walks every eighth note');
	assert.ok(patternScores.postpunk.bass.every(Boolean), 'post-punk bass drives every eighth note');
	for (const id of ['cooljazz', 'hardbop', 'modaljazz', 'souljazz', 'neosoul', 'boogiewoogie']) {
		assert.equal(patternScores[id].swing, true, id);
	}
});

test('files 050–061 carry distinct, artist-free, tempo-matched prompts across all three models', () => {
	const cues = {
		cooljazz: 'vibrato', hardbop: 'blues', modaljazz: 'dorian', souljazz: 'organ',
		postpunk: 'angular', shoegaze: 'reverb', thrash: 'palm-muted', doom: 'downtuned',
		dubstep: 'sub-bass', boombap: 'chopped', neosoul: 'electric piano', boogiewoogie: 'eight-to-the-bar'
	};
	for (const [, id] of specs) {
		const genre = catalog.get(id);
		const entry = generationPrompts.entry(id);
		const tempo = `${patternScores[id].bpm} BPM`;
		const texts = [entry.stable.text, entry.yue2.style, entry.ace.caption];
		assert.equal(entry.stable.seconds, 30);
		assert.equal(entry.stable.steps, 8);
		assert.match(entry.yue2.style, /^English, .*instrumental, no vocals,/);
		assert.equal(entry.yue2.lyrics, '');
		assert.ok(entry.ace.caption.startsWith('Instrumental '));
		assert.equal(entry.ace.duration, 30);
		assert.equal(entry.ace.lyrics, '');
		assert.equal(new Set(texts).size, 3, `${id}: distinct model phrasing`);
		for (const text of texts) {
			const lower = text.toLowerCase();
			assert.ok(text.includes(tempo), `${id}: missing ${tempo}`);
			assert.ok(lower.includes(cues[id]), `${id}: missing ${cues[id]} cue`);
			for (const artist of [genre.landmark.artist, genre.study.artist]) {
				assert.ok(!lower.includes(artist.toLowerCase()), `${id}: artist name leaked (${artist})`);
			}
		}
	}
});
