// owns: export generation prompts to batch-generator JSON packs
// edit for: pack shapes, genre filtering and output paths
const fs = require('node:fs');
const path = require('node:path');
const catalog = require('../js/catalog.js');
const generationPrompts = require('../js/prompts.js');
const { patternScores } = require('../js/audio.js');
const base = path.join(__dirname, '..');

function entries() {
	return catalog.genres.map(genre => {
		const entry = generationPrompts.entry(genre.id);
		if (!entry || !entry.stable || !entry.yue2 || !entry.ace) throw new Error(`missing prompt for ${genre.id}`);
		return { genre, entry };
	});
}

function yue2Pack(rows) {
	return { samples: rows.map(({ genre, entry }) => ({
		genre_id: genre.id, sample_id: entry.sample_id, style: entry.yue2.style, lyrics: entry.yue2.lyrics
	})) };
}

function stablePack(rows) {
	return {
		aim: rows.map(({ genre, entry }) => ({
			id: `${genre.id}-${entry.sample_id}`, text: entry.stable.text,
			seconds: entry.stable.seconds, steps: entry.stable.steps
		})),
		armed: [], launch: [], fly: []
	};
}

function acePack(rows) {
	return rows.map(({ genre, entry }) => ({
		genre_id: genre.id, sample_id: entry.sample_id, caption: entry.ace.caption,
		lyrics: entry.ace.lyrics, duration: entry.ace.duration
	}));
}

function unifiedPack(rows) {
	return { list: rows.map(({ genre, entry }) => ({
		genre_id: genre.id, sample_id: entry.sample_id, bpm: patternScores[genre.id].bpm,
		stable: { text: entry.stable.text, seconds: entry.stable.seconds, steps: entry.stable.steps },
		yue2: { style: entry.yue2.style, lyrics: entry.yue2.lyrics },
		ace: { caption: entry.ace.caption, lyrics: entry.ace.lyrics, duration: entry.ace.duration }
	})) };
}

function main(argv) {
	const modelIndex = argv.indexOf('--model');
	const outIndex = argv.indexOf('--out');
	const model = modelIndex >= 0 ? argv[modelIndex + 1] : 'unified';
	const out = outIndex >= 0 ? argv[outIndex + 1] : null;
	const genreIndex = argv.indexOf('--genre');
	const wanted = genreIndex >= 0 ? argv[genreIndex + 1].split(',') : null;
	const rows = entries().filter(({ genre }) => !wanted || wanted.includes(genre.id));
	if (!rows.length) throw new Error('no genres selected');
	const pack = model === 'yue2' ? yue2Pack(rows)
		: model === 'stable-audio' ? stablePack(rows)
		: model === 'ace-music-flash' ? acePack(rows)
		: unifiedPack(rows);
	const text = JSON.stringify(pack, null, '\t') + '\n';
	if (out) fs.writeFileSync(path.resolve(out), text);
	else process.stdout.write(text);
}

if (require.main === module) main(process.argv.slice(2));
module.exports = { entries, yue2Pack, stablePack, acePack, unifiedPack };
