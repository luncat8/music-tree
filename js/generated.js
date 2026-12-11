// owns: generated take browsing and model comparison
// edit for: take cards, model selection and provenance display
const atlasGenerated = {
	model: 'stable-audio',
	init(catalog, prompts) {
		this.catalog = catalog;
		this.prompts = prompts;
		this.page = $('profile-page');
		this.page.addEventListener('click', event => {
			const button = event.target.closest('[data-model]');
			if (!button) return;
			this.model = button.dataset.model;
			if (this.genre) this.page.innerHTML = this.render(this.genre);
		});
	},
	takes(genreId, model) {
		const index = typeof generatedIndex !== 'undefined' ? generatedIndex : { takes: [] };
		return (index.takes || []).filter(take => take.genre_id === genreId && take.model === model)
			.sort((a, b) => a.take - b.take || a.src.localeCompare(b.src));
	},
	promptText(genreId, model) {
		if (!this.prompts) return '';
		const prompt = this.prompts.get(genreId, model);
		if (!prompt) return '';
		return model === 'stable-audio' ? prompt.text : prompt.style;
	},
	takeCard(take) {
		const meta = [`take ${take.take}`, `seed ${take.seed}`, take.checkpoint].filter(Boolean).join(' · ');
		return `<article class="take-card"><div class="take-head"><strong>Take ${take.take}</strong><span>${meta}</span></div><audio controls preload="none" src="${take.src}"></audio><p class="take-src">${take.src}</p></article>`;
	},
	render(genre) {
		this.genre = genre;
		const model = this.model;
		const label = model === 'stable-audio' ? 'Stable Audio 3' : 'YuE2';
		const other = model === 'stable-audio' ? 'yue2' : 'stable-audio';
		const otherLabel = other === 'stable-audio' ? 'Stable Audio 3' : 'YuE2';
		const takes = this.takes(genre.id, model);
		const otherTake = this.takes(genre.id, other).find(take => take.take === 1);
		const prompt = this.promptText(genre.id, model) || 'No prompt written for this model yet.';
		const buttons = ['stable-audio', 'yue2'].map(name => {
			const active = name === model;
			const text = name === 'stable-audio' ? 'Stable Audio 3' : 'YuE2';
			return `<button type="button" class="model-button${active ? ' is-active' : ''}" data-model="${name}" aria-pressed="${active}">${text}</button>`;
		}).join('');
		const takeList = takes.length
			? takes.map(take => this.takeCard(take)).join('')
			: `<p class="empty-takes">No ${label} takes for this genre yet. Run the batch generator, rebuild the index, then reload.</p>`;
		const compare = otherTake
			? `<section class="file-section"><h4 class="section-kicker">Take 1 across models</h4><p>Same sample and take number. Flip the model above to hear more takes.</p>${this.takeCard(otherTake)}</section>`
			: '';
		return `<section class="file-section"><h4 class="section-kicker">Model</h4><div class="model-row">${buttons}</div></section>`
			+ `<section class="file-section"><h4 class="section-kicker">${label} prompt</h4><p class="prompt-text">${prompt}</p></section>`
			+ `<section class="file-section"><h4 class="section-kicker">${label} takes</h4>${takeList}</section>`
			+ compare;
	}
};

if (typeof module !== 'undefined' && module.exports) module.exports = atlasGenerated;
