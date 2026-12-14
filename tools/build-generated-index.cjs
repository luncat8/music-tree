// owns: collect generated audio into the tree index
// edit for: sidecar mapping, copy layout and index shape
const fs = require('node:fs');
const path = require('node:path');
const catalog = require('../js/catalog.js');
const base = path.join(__dirname, '..');
const audioExts = ['.opus', '.flac', '.mp3', '.wav', '.ogg', '.m4a', '.aac'];

function modelOf(meta) {
	const workflow = String(meta.workflow || '');
	if (workflow.includes('stable')) return 'stable-audio';
	if (workflow.includes('ace')) return 'ace-music-flash';
	if (workflow.includes('yue2')) return 'yue2';
	return meta.genre_id ? 'yue2' : 'stable-audio';
}

function genreOf(meta) {
	if (meta.genre_id) return meta.genre_id;
	const sample = String(meta.sample_id || '');
	const dash = sample.indexOf('-');
	return dash > 0 ? sample.slice(0, dash) : sample;
}

function collect(root, destRoot = path.join(base, 'generated')) {
	const takes = [];
	if (!fs.existsSync(root)) return takes;
	const walk = dir => {
		for (const name of fs.readdirSync(dir).sort()) {
			const full = path.join(dir, name);
			if (fs.statSync(full).isDirectory()) walk(full);
			else if (name.endsWith('.json')) {
				const media = full.slice(0, -'.json'.length);
				if (!audioExts.some(ext => media.endsWith(ext)) || !fs.existsSync(media)) continue;
				let meta;
				try { meta = JSON.parse(fs.readFileSync(full, 'utf8')); } catch { continue; }
				if (!meta || !meta.checkpoint) continue;
				const genreId = genreOf(meta);
				const genre = catalog.get(genreId);
				if (!genre) continue;
				const model = modelOf(meta);
				const sampleId = meta.genre_id ? meta.sample_id : String(meta.sample_id).replace(`${genreId}-`, '');
				const take = meta.take || 1;
				const ext = path.extname(media);
				const dest = path.join(destRoot, `${String(genre.file).padStart(3, '0')}-${genre.id}`, model, sampleId, `take-${take}${ext}`);
				fs.mkdirSync(path.dirname(dest), { recursive: true });
				if (path.resolve(media) !== path.resolve(dest)) fs.copyFileSync(media, dest);
				takes.push({
					genre_id: genreId, file: genre.file, model, workflow: meta.workflow || '',
					checkpoint: meta.checkpoint, sample_id: sampleId, take, seed: meta.seed,
					src: path.relative(path.dirname(destRoot), dest).split(path.sep).join('/'),
					text: meta.style || meta.caption || meta.text || '', lyrics: meta.lyrics || '', seconds: meta.seconds || meta.duration || null
				});
			}
		}
	};
	walk(root);
	takes.sort((a, b) => a.file - b.file || a.model.localeCompare(b.model) || a.sample_id.localeCompare(b.sample_id) || a.take - b.take);
	return takes;
}

function defaultSource() {
	return [process.env.MUSIC_TREE_TAKES, path.join(base, '..', 'output', 'music-tree')]
		.filter(Boolean).map(folder => path.resolve(folder)).find(folder => fs.existsSync(folder)) || path.join(base, 'generated');
}

function main(argv) {
	const srcIndex = argv.indexOf('--src');
	const src = srcIndex >= 0 ? path.resolve(argv[srcIndex + 1]) : defaultSource();
	const takes = collect(src);
	const index = { version: 1, takes };
	fs.writeFileSync(path.join(base, 'generated', 'index.js'),
		`// owns: collected generation takes for offline listening\n// edit for: rebuild with tools/build-generated-index.cjs\nconst generatedIndex = ${JSON.stringify(index, null, '\t')};\n\nif (typeof module !== 'undefined' && module.exports) module.exports = generatedIndex;\n`);
	process.stdout.write(`${takes.length} takes\n`);
}

if (require.main === module) main(process.argv.slice(2));
module.exports = { collect, modelOf, genreOf, defaultSource };
