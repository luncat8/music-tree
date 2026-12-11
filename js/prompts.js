// owns: generation prompt composition across models
// edit for: model metadata, prompt joining and lookup
const generationPrompts = {
	models: {
		'stable-audio': { label: 'Stable Audio 3', workflow: 'audio_stable_audio_3_medium_api' },
		yue2: { label: 'YuE2', workflow: 'audio_yue2_text2music_api' }
	},
	list: [],
	byGenre: {},
	publish(stableList, yue2List) {
		this.list = [];
		this.byGenre = {};
		const stable = new Map(stableList.map(prompt => [prompt.genre_id, prompt]));
		const yue2 = new Map(yue2List.map(prompt => [prompt.genre_id, prompt]));
		for (const genreId of new Set([...stable.keys(), ...yue2.keys()])) {
			const entry = { genre_id: genreId, sample_id: 'main', stable: stable.get(genreId) || null, yue2: yue2.get(genreId) || null };
			this.list.push(entry);
			this.byGenre[genreId] = entry;
		}
		this.list.sort((a, b) => a.genre_id.localeCompare(b.genre_id));
		return this;
	},
	get(genreId, model) {
		const entry = this.byGenre[genreId];
		if (!entry) return null;
		return entry[model === 'stable-audio' ? 'stable' : model === 'yue2' ? 'yue2' : null] || null;
	},
	entry(genreId) {
		return this.byGenre[genreId] || null;
	}
};

if (typeof stableAudioPrompts !== 'undefined' && typeof yue2Prompts !== 'undefined') generationPrompts.publish(stableAudioPrompts, yue2Prompts);

if (typeof module !== 'undefined' && module.exports) {
	generationPrompts.publish(require('./prompts/stable-audio.js'), require('./prompts/yue2.js'));
	module.exports = generationPrompts;
}
