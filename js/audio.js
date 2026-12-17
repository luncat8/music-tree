// owns: Web Audio synthesis, scheduling and transport lifecycle
// edit for: oscillator envelopes, timbres and playback cancellation
const atlasAudio = {
	context: null, bus: null, noise: null, sources: [], ticket: 0, active: false, timer: 0, scores: null, drums: null,
	init(notify) {
		this.notify = notify;
	},
	prepare() {
		if (this.context) return;
		this.context = new AudioContext();
		const rate = this.context.sampleRate;
		this.noise = this.context.createBuffer(1, Math.ceil(rate * .16), rate);
		const samples = this.noise.getChannelData(0);
		for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
	},
	envelope(source, when, length, volume, cutoff, type) {
		const ctx = this.context;
		const filter = ctx.createBiquadFilter();
		filter.type = type;
		filter.frequency.value = cutoff;
		const gain = ctx.createGain();
		gain.gain.setValueAtTime(.0001, when);
		gain.gain.exponentialRampToValueAtTime(volume, when + .007);
		gain.gain.exponentialRampToValueAtTime(.0001, when + length);
		source.connect(filter).connect(gain).connect(this.bus);
		source.start(when);
		source.stop(when + length + .01);
		this.sources.push(source);
	},
	tone(midi, when, length, voice, volume, cutoff) {
		if (!midi) return;
		const oscillator = this.context.createOscillator();
		oscillator.type = voice;
		oscillator.frequency.value = 440 * 2 ** ((midi - 69) / 12);
		this.envelope(oscillator, when, length, volume, cutoff, 'lowpass');
	},
	drum(when, isSnare) {
		if (isSnare) return this.rattle(when, .105, .12, 1300);
		const kick = this.context.createOscillator();
		kick.frequency.setValueAtTime(118, when);
		kick.frequency.exponentialRampToValueAtTime(42, when + .11);
		this.envelope(kick, when, .15, .31, 650, 'lowpass');
	},
	rattle(when, length, volume, cutoff) {
		const noise = this.context.createBufferSource();
		noise.buffer = this.noise;
		this.envelope(noise, when, length, volume, cutoff, 'highpass');
	},
	schedule(score, bpm = score.bpm) {
		const ctx = this.context;
		const beat = 60 / bpm;
		const start = ctx.currentTime + .035;
		this.bus = ctx.createGain();
		this.bus.gain.value = .48;
		this.bus.connect(ctx.destination);
		for (let i = 0; i < 16; i++) {
			const offbeat = i % 2;
			const when = start + (Math.floor(i / 2) + offbeat * (score.swing ? 2 / 3 : .5)) * beat;
			this.tone(score.lead[i], when, beat * (offbeat ? .31 : .51), score.voice, .18, 2050);
			this.tone(score.bass[i], when, beat * .65, 'triangle', .31, 660);
			this.rattle(when, offbeat ? .045 : .065, offbeat ? .04 : .058, 6200);
		}
		const { kicks, snares } = (this.drums || patternDrums)(score);
		for (const offset of kicks) this.drum(start + offset * beat, false);
		for (const offset of snares) this.drum(start + offset * beat, true);
		for (const [offset, duration, ...notes] of score.chords) {
			for (const pitch of notes) this.tone(pitch, start + offset * beat, duration * beat, score.voice, .085, 1450);
		}
		return 8 * beat + .1;
	},
	async toggle(id, bpm) {
		if (this.active) return this.stop();
		const ticket = ++this.ticket;
		this.active = true;
		try {
			this.prepare();
			if (this.context.state !== 'running') await this.context.resume();
			if (ticket !== this.ticket) return;
			const seconds = this.schedule((this.scores || patternScores)[id], bpm);
			this.notify('playing');
			this.timer = setTimeout(() => this.stop(), seconds * 1000);
		} catch {
			if (ticket !== this.ticket) return;
			this.stop();
			this.notify('unavailable');
		}
	},
	stop() {
		this.ticket++;
		this.active = false;
		clearTimeout(this.timer);
		if (this.bus) {
			const bus = this.bus;
			const now = this.context.currentTime;
			const end = now + .02;
			// Anchor current gain before ramping so Web Audio fades cleanly instead of stepping.
			bus.gain.setValueAtTime(bus.gain.value, now);
			bus.gain.linearRampToValueAtTime(0, end);
			for (const source of this.sources) source.stop(end);
			setTimeout(() => bus.disconnect(), 30);
		}
		this.sources.length = 0;
		this.bus = null;
		this.notify('idle');
	}
};

if (typeof module !== 'undefined' && module.exports) {
	const { patternScores, patternDrums } = require('./scores.js');
	atlasAudio.scores = patternScores;
	atlasAudio.drums = patternDrums;
	module.exports = { patternScores, patternDrums, atlasAudio };
}
