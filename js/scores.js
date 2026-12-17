// owns: original two-bar pattern scores and drum helpers
// edit for: rhythms, voicings, tempos and study guides
const backbeatDrums = { kicks: [0, 2, 4, 6], snares: [1, 3, 5, 7] };
const floorDrums = { ...backbeatDrums, kicks: [0, 1, 2, 3, 4, 5, 6, 7] };
// Keep the reggae backing intact so the dub mix can be compared with its source.
const oneDropDrums = { kicks: [2, 6], snares: [2, 6] };
const oneDropBass = [0, 36, 0, 43, 0, 0, 46, 43, 0, 41, 0, 48, 0, 0, 44, 43];
const patternScores = {
	blues: {
		name: 'E shuffle', bpm: 92, swing: true, voice: 'triangle',
		guide: 'A two-bar slice of an E shuffle. The bass rocks between the fifth and sixth; the treble answers in swung pairs.',
		lead: [0, 64, 67, 69, 0, 67, 64, 0, 0, 64, 67, 70, 69, 67, 64, 0], bass: [40, 47, 40, 49, 40, 47, 40, 49, 40, 47, 40, 49, 40, 47, 40, 49],
		chords: [[0, .8, 52, 59], [2, .7, 52, 61], [4, .8, 52, 59], [6, .7, 52, 61]]
	},
	chicagoblues: {
		name: 'Stop-time answer', bpm: 96, swing: true, voice: 'sawtooth',
		guide: 'Count through the space after each band hit. A short treble answer enters late in the bar while the quieter subdivision keeps swinging.',
		lead: [0, 0, 0, 0, 0, 67, 69, 70, 0, 0, 0, 0, 69, 67, 64, 0], bass: [40, 0, 0, 0, 0, 0, 0, 0, 40, 0, 0, 0, 0, 0, 0, 0],
		drums: { kicks: [0, 4], snares: [0, 4] }, chords: [[0, .4, 52, 56, 62], [4, .4, 52, 56, 62]]
	},
	jazz: {
		name: 'Swung ii–V–I', bpm: 120, swing: true, voice: 'triangle',
		guide: 'Dm7 and G7 resolve to Cmaj7. A walking bass marks the quarter notes while the treble leans into the late half of each swung pair.',
		lead: [0, 65, 69, 72, 71, 0, 67, 65, 64, 0, 67, 69, 71, 67, 64, 0], bass: [38, 0, 41, 0, 43, 0, 47, 0, 48, 0, 52, 0, 55, 0, 47, 0],
		chords: [[0, .66, 53, 57, 60], [2, .7, 53, 59, 62], [4, 1, 52, 55, 59], [6.67, .55, 55, 59, 64]]
	},
	swing: {
		name: 'Section riff', bpm: 144, swing: true, voice: 'triangle',
		guide: 'A short F6 riff answers itself over four walking bass notes per bar. The offbeats arrive late, not halfway between the beats.',
		lead: [65, 0, 69, 72, 74, 0, 72, 69, 67, 0, 70, 74, 72, 0, 69, 65], bass: [41, 0, 45, 0, 48, 0, 50, 0, 43, 0, 46, 0, 48, 0, 40, 0],
		chords: [[0, .4, 57, 60, 62], [1, .4, 57, 60, 62], [2, .4, 57, 60, 62], [3, .4, 57, 60, 62], [4, .5, 58, 62, 65], [6, .55, 58, 60, 64]]
	},
	bebop: {
		name: 'Approach tones', bpm: 172, swing: true, voice: 'triangle',
		guide: 'A quick eighth-note line connects Dm7, G7 and Cmaj7. Brief chromatic neighbors pull the ear toward each new chord tone.',
		lead: [62, 65, 69, 72, 71, 69, 68, 67, 64, 67, 71, 74, 73, 72, 67, 64], bass: [38, 0, 45, 0, 43, 0, 47, 0, 48, 0, 52, 0, 55, 0, 47, 0],
		chords: [[.67, .4, 53, 57, 60], [2.67, .4, 53, 59, 62], [4, .8, 52, 55, 59], [7, .45, 52, 55, 59]]
	},
	rhythm: {
		name: 'Backbeat boogie', bpm: 108, swing: true, voice: 'triangle',
		guide: 'A rising boogie bass in A sits underneath short chord punches. The snare answers the kick on beats two and four.',
		lead: [0, 0, 64, 0, 66, 0, 67, 64, 0, 0, 64, 0, 67, 66, 64, 0], bass: [33, 45, 37, 45, 40, 45, 42, 43, 33, 45, 37, 45, 40, 45, 43, 42],
		chords: [[1, .4, 57, 61, 64], [3, .4, 57, 61, 64], [5, .4, 57, 61, 64], [7, .4, 57, 61, 64]]
	},
	soul: {
		name: 'Gospel cadence', bpm: 82, swing: false, voice: 'sine',
		guide: 'An F major chord returns home to C. A little pentatonic answer floats over the held harmony and a steady backbeat.',
		lead: [0, 0, 65, 69, 72, 0, 69, 67, 64, 0, 0, 67, 69, 67, 64, 0], bass: [41, 0, 0, 48, 45, 0, 48, 0, 36, 0, 0, 43, 40, 0, 43, 0],
		chords: [[0, 3.5, 53, 57, 60], [4, 3.5, 52, 55, 60]]
	},
	funk: {
		name: 'Pocket vamp', bpm: 104, swing: false, voice: 'square',
		guide: 'A clipped E minor vamp lands hard on the first beat. Short sixteenth-note chord stabs fill the gaps around the bass.',
		lead: [64, 0, 0, 67, 0, 64, 0, 0, 64, 0, 0, 67, 0, 69, 67, 0], bass: [40, 0, 0, 52, 0, 43, 45, 0, 40, 0, 0, 47, 0, 43, 0, 45],
		chords: [[.75, .18, 55, 59, 62], [1.5, .18, 55, 59, 62], [2.75, .18, 55, 59, 62], [3.5, .18, 55, 59, 62], [4.75, .18, 55, 59, 62], [6.25, .18, 55, 59, 62], [7.5, .18, 55, 59, 62]]
	},
	rock: {
		name: 'Driving fifths', bpm: 132, swing: false, voice: 'sawtooth',
		guide: 'Straight eighth notes and fifths in A lock the bass to a repeated guitar figure. Listen for the strong backbeat.',
		lead: [57, 64, 57, 64, 57, 66, 57, 64, 62, 69, 62, 69, 57, 66, 57, 64], bass: [33, 0, 33, 0, 33, 0, 33, 0, 38, 0, 38, 0, 33, 0, 33, 0],
		chords: [[0, .6, 45, 52], [2, .6, 45, 52], [4, .6, 50, 57], [6, .6, 45, 52]]
	},
	metal: {
		name: 'Low pedal riff', bpm: 98, swing: false, voice: 'sawtooth',
		guide: 'Short low E attacks alternate with sustained power chords. The B-flat above E supplies a dark tritone contrast.',
		lead: [40, 40, 0, 40, 46, 0, 45, 0, 40, 40, 0, 40, 43, 0, 42, 0], bass: [28, 28, 0, 28, 34, 0, 33, 0, 28, 28, 0, 28, 31, 0, 30, 0],
		chords: [[2, .8, 46, 53], [3, .8, 45, 52], [6, .8, 43, 50], [7, .8, 42, 49]]
	},
	punk: {
		name: 'Downstroke drive', bpm: 174, swing: false, voice: 'sawtooth',
		guide: 'Unbroken straight eighths drive an A–D–E power-chord figure. Each attack is short and equally weighted, like repeated downstrokes.',
		lead: [52, 52, 52, 52, 52, 52, 52, 52, 57, 57, 57, 57, 59, 59, 59, 59], bass: [33, 33, 33, 33, 33, 33, 33, 33, 38, 38, 38, 38, 40, 40, 40, 40],
		chords: [[0, .7, 45, 52], [2, .7, 45, 52], [4, .7, 50, 57], [6, .7, 52, 59]]
	},
	disco: {
		name: 'Four-on-the-floor', bpm: 118, swing: false, voice: 'triangle', drums: floorDrums,
		guide: 'A D minor groove with a kick on every beat. An octave bass pushes the pulse while short string stabs answer on the offbeats.',
		lead: [0, 69, 0, 74, 0, 69, 0, 72, 0, 69, 0, 74, 76, 0, 74, 72], bass: [38, 50, 38, 50, 41, 53, 41, 53, 43, 55, 43, 55, 45, 57, 45, 57],
		chords: [[1, .28, 62, 65, 69, 72], [3, .28, 62, 65, 69, 72], [5, .28, 65, 69, 72, 76], [7, .28, 65, 69, 72, 76]]
	},
	hiphop: {
		name: 'Loop and break', bpm: 96, swing: false, voice: 'square', drums: { ...backbeatDrums, kicks: [0, 2.5, 4, 6.5] },
		guide: 'A Funk-flavoured break cycles under a short three-note riff. The kick lands off the beat so the loop feels repeated rather than played.',
		lead: [0, 0, 64, 0, 67, 0, 0, 64, 0, 0, 67, 0, 71, 0, 69, 0], bass: [39, 0, 0, 39, 0, 0, 51, 0, 39, 0, 0, 39, 0, 0, 46, 0],
		chords: [[0, .4, 55, 58, 62], [2.5, .3, 55, 58, 62], [4, .4, 55, 58, 63], [6.5, .3, 55, 58, 63]]
	},
	fusion: {
		name: 'Electric vamp', bpm: 128, swing: false, voice: 'sawtooth',
		guide: 'An E dorian vamp in an uneven seven-sixteenth figure. Electric piano chords sit above a bass that favours the offbeats.',
		lead: [64, 67, 71, 0, 74, 0, 71, 67, 64, 66, 69, 0, 73, 0, 69, 66], bass: [40, 0, 47, 40, 0, 50, 0, 40, 40, 0, 47, 40, 0, 52, 0, 45],
		chords: [[0, .5, 64, 67, 71], [2, .4, 64, 67, 71], [4, .5, 66, 69, 73], [6, .4, 66, 69, 73]]
	},
	altrock: {
		name: 'Quiet to loud', bpm: 124, swing: false, voice: 'sawtooth',
		guide: 'A bare guitar figure opens into a full four-chord chorus. The verse stays thin and quiet so the loud section hits harder.',
		lead: [52, 0, 52, 0, 55, 0, 52, 0, 59, 59, 59, 59, 57, 57, 55, 52], bass: [28, 0, 28, 0, 33, 0, 28, 0, 35, 35, 35, 35, 33, 33, 31, 28],
		chords: [[0, .7, 40, 47], [2, .7, 45, 52], [4, .8, 47, 54], [6, .8, 45, 52]]
	},
	house: {
		name: 'Offbeat piano', bpm: 122, swing: false, voice: 'triangle', drums: floorDrums,
		guide: 'A kick marks each beat while C minor seventh chords stab on the offbeats. Listen for the bass notes that answer the keys.',
		lead: [0, 0, 0, 67, 0, 70, 0, 0, 0, 0, 0, 67, 0, 72, 70, 0], bass: [36, 0, 36, 48, 0, 36, 43, 0, 36, 0, 36, 48, 0, 36, 46, 43],
		chords: [[.5, .28, 60, 63, 67, 70], [1.5, .22, 60, 63, 67, 70], [3.5, .28, 60, 63, 67, 70], [4.5, .28, 60, 63, 67, 70], [5.5, .22, 60, 63, 67, 70], [7.5, .28, 60, 63, 67, 70]]
	},
	techno: {
		name: 'Sequenced pulse', bpm: 132, swing: false, voice: 'square', drums: { ...floorDrums, snares: [3, 7] },
		guide: 'A constant kick sets the grid for a clipped synth sequence. The bass stays on one note while a few high stabs shift the accents.',
		lead: [58, 0, 58, 65, 0, 58, 61, 0, 58, 0, 58, 65, 0, 58, 63, 0], bass: [0, 34, 0, 34, 0, 34, 0, 34, 0, 34, 0, 34, 0, 34, 0, 34],
		chords: [[2.75, .16, 61, 66], [6.75, .16, 63, 65]]
	},
	dnb: {
		name: 'Chopped break', bpm: 172, swing: false, voice: 'sine', drums: { kicks: [0, 2.5, 4, 5.75, 6.5], snares: [1, 3, 5, 7] },
		guide: 'Kicks slip between the backbeats at 172 BPM. Count bass accents at half that speed while the opening chord hangs over the break.',
		lead: [0, 0, 0, 0, 67, 0, 0, 70, 0, 0, 0, 0, 74, 0, 72, 0], bass: [31, 0, 0, 0, 31, 0, 0, 34, 31, 0, 0, 0, 37, 0, 0, 34],
		chords: [[0, 1.6, 55, 58, 62, 69], [4, 1.6, 55, 58, 60, 65]]
	},
	grunge: {
		name: 'Drop D weight', bpm: 112, swing: false, voice: 'sawtooth',
		guide: 'A sparse guitar figure opens up into stacked power chords. Hear how the low D returns with the full band at the end.',
		lead: [50, 0, 53, 0, 55, 53, 0, 0, 57, 57, 55, 55, 53, 53, 50, 50], bass: [26, 0, 0, 0, 29, 0, 0, 0, 33, 33, 31, 31, 29, 29, 26, 26],
		chords: [[4, .85, 45, 52, 57], [5, .85, 43, 50, 55], [6, .85, 41, 48, 53], [7, .9, 38, 45, 50]]
	},
	hardcore: {
		name: 'Rave stabs', bpm: 148, swing: false, voice: 'triangle', drums: { ...floorDrums, snares: [1, 2.75, 3, 5, 6.5, 7] },
		guide: 'A kick keeps every beat while extra snare hits cut across it. Short minor chords echo the piano stabs of UK rave.',
		lead: [0, 74, 0, 77, 0, 76, 74, 0, 0, 74, 0, 81, 77, 0, 76, 0], bass: [38, 0, 38, 50, 0, 38, 45, 0, 38, 0, 38, 50, 0, 41, 43, 0],
		chords: [[.5, .3, 62, 65, 69], [2.75, .2, 62, 65, 69], [3.5, .24, 65, 69, 72], [4.5, .3, 62, 65, 69], [6.5, .22, 60, 64, 67], [7.5, .22, 60, 64, 67]]
	},
	jungle: {
		name: 'Sliced break', bpm: 160, swing: false, voice: 'sine', drums: { kicks: [0, 1.75, 2.5, 4, 5.5, 6.75], snares: [1, 2.25, 3, 3.5, 4.75, 5, 6.25, 7, 7.5] },
		guide: 'Snares jump ahead of the beat and double up before the bar ends. Follow the slower bass phrase underneath the sixteenth-note drum edits.',
		lead: [0, 0, 0, 72, 0, 0, 0, 0, 0, 0, 0, 70, 0, 0, 0, 67], bass: [31, 31, 0, 0, 31, 0, 0, 38, 34, 34, 0, 0, 31, 0, 0, 0],
		chords: [[1.5, .26, 63, 67, 74], [5.5, .24, 62, 65, 70]]
	},
	ska: {
		name: 'Offbeat chop', bpm: 128, swing: false, voice: 'square',
		guide: 'The bass walks on all four beats. Count “one and two and”: the short D and G chords land on each “and”, while a high horn-like phrase answers in the second bar.',
		lead: [0, 0, 0, 0, 0, 0, 0, 0, 71, 0, 74, 76, 74, 0, 71, 0], bass: [38, 0, 42, 0, 45, 0, 42, 0, 43, 0, 47, 0, 50, 0, 45, 0],
		chords: [[.5, .2, 57, 62, 66], [1.5, .2, 57, 62, 66], [2.5, .2, 57, 62, 66], [3.5, .2, 57, 62, 66], [4.5, .2, 59, 62, 67], [5.5, .2, 59, 62, 67], [6.5, .2, 59, 62, 67], [7.5, .2, 59, 62, 67]]
	},
	rocksteady: {
		name: 'Bass pickup', bpm: 84, swing: false, voice: 'triangle',
		guide: 'At this slower pace the bass has room to sing. Listen for the C sharp just before bar two: it leads up to D while the chord chops leave a gap.',
		lead: [0, 0, 64, 66, 0, 64, 61, 0, 0, 0, 66, 69, 0, 66, 64, 0], bass: [33, 0, 0, 40, 45, 0, 0, 37, 38, 0, 0, 45, 42, 0, 0, 40],
		chords: [[.5, .25, 57, 61, 64], [1.5, .25, 57, 61, 64], [2.5, .25, 57, 61, 64], [4.5, .25, 57, 62, 66], [5.5, .25, 57, 62, 66], [6.5, .25, 57, 62, 66]]
	},
	reggae: {
		name: 'One drop', bpm: 76, swing: false, voice: 'triangle', drums: oneDropDrums,
		guide: 'Count four beats to a bar. The kick leaves beat one empty and meets the snare on three. The bass enters between beats under clipped C minor and F minor chords.',
		lead: [0, 0, 0, 0, 0, 70, 67, 0, 0, 0, 0, 68, 0, 0, 72, 0], bass: oneDropBass,
		chords: [[.5, .22, 55, 60, 63, 67], [1.5, .22, 55, 60, 63, 67], [2.5, .22, 55, 60, 63, 67], [3.5, .22, 55, 60, 63, 67], [4.5, .22, 56, 60, 65, 68], [5.5, .22, 56, 60, 65, 68], [6.5, .22, 56, 60, 65, 68], [7.5, .22, 56, 60, 65, 68]]
	},
	dub: {
		name: 'Echo return', bpm: 76, swing: false, voice: 'triangle', drums: oneDropDrums,
		guide: 'This is a version of the reggae study: the bass and one drop stay put. Only the first chord chop of each bar remains, followed by two shorter, thinner repeats three quarters of a beat apart.',
		lead: [0, 0, 0, 0, 0, 0, 67, 0, 0, 0, 0, 0, 0, 0, 72, 0], bass: oneDropBass,
		chords: [[.5, .22, 55, 60, 63, 67], [1.25, .16, 60, 63, 67], [2, .1, 63, 67], [4.5, .22, 56, 60, 65, 68], [5.25, .16, 60, 65, 68], [6, .1, 65, 68]]
	},
	motown: {
		name: 'Bass pickup', bpm: 124, swing: false, voice: 'triangle', drums: { ...backbeatDrums, snares: [1, 1.5, 3, 3.5, 5, 5.5, 7, 7.5] },
		guide: 'A shuffle-free C major with tambourine on every backbeat. The bass reaches the next chord early, so each bar arrives before the drums confirm it.',
		lead: [0, 67, 0, 72, 0, 71, 69, 0, 67, 0, 72, 74, 72, 69, 67, 0], bass: [36, 0, 43, 45, 0, 47, 48, 0, 41, 0, 48, 50, 0, 52, 43, 0],
		chords: [[0, .4, 60, 64, 67], [2, .4, 60, 64, 67], [4, .4, 60, 64, 69], [6, .5, 60, 65, 69]]
	},
	psyc: {
		name: 'Modal drone', bpm: 108, swing: false, voice: 'sawtooth',
		guide: 'An A drone holds while the guitar and bass circle E and G. Feedback-like repeats stay on the same two chords, so the interest comes from the texture rather than the progression.',
		lead: [57, 0, 64, 0, 55, 0, 64, 0, 57, 0, 66, 0, 55, 0, 62, 0], bass: [33, 0, 0, 0, 33, 0, 0, 0, 31, 0, 0, 0, 31, 0, 0, 0],
		chords: [[0, 1.9, 45, 52, 57], [4, 1.9, 43, 50, 55]]
	},
	prog: {
		name: 'Seven-eight riff', bpm: 126, swing: false, voice: 'square',
		guide: 'A seven-eight bar repeats an E minor figure, then the second bar opens into held chords. Count seven before each return to the top of the riff.',
		lead: [64, 64, 0, 64, 67, 0, 71, 0, 71, 0, 69, 0, 67, 0, 64, 0], bass: [28, 28, 0, 28, 31, 0, 35, 0, 35, 0, 33, 0, 31, 0, 28, 0],
		chords: [[0, .6, 52, 59, 64], [3.5, .6, 52, 59, 64], [4, 1.8, 50, 57, 62], [6, 1.7, 52, 59, 64]]
	},
	dnb_pop: {
		name: 'Reese and breaks', bpm: 174, swing: false, voice: 'sine', drums: { kicks: [0, 2.5, 4, 6], snares: [1, 3, 5, 7] },
		guide: 'A slow two-note bass holds under a fast break. The chords hang for a full bar each so the drums do the moving.',
		lead: [0, 0, 0, 0, 0, 0, 0, 0, 71, 0, 0, 0, 0, 0, 0, 0], bass: [33, 0, 0, 0, 0, 0, 0, 0, 31, 0, 0, 0, 33, 0, 0, 0],
		chords: [[0, 3.8, 57, 60, 64, 69], [4, 3.8, 55, 59, 62, 67]]
	},
	triphop: {
		name: 'Dusty loop', bpm: 88, swing: false, voice: 'triangle', drums: { kicks: [0, 1.75, 4, 5.5], snares: [1, 3, 5, 7] },
		guide: 'A slow D minor loop with a heavy backbeat and a little extra kick. The chords stay for two beats each and the melody never rises above a murmur.',
		lead: [0, 0, 65, 0, 69, 0, 0, 67, 0, 0, 65, 0, 62, 0, 0, 0], bass: [38, 0, 0, 0, 41, 0, 0, 0, 38, 0, 0, 0, 36, 0, 0, 0],
		chords: [[0, 1.4, 53, 57, 60], [2, 1.4, 53, 57, 60], [4, 1.4, 50, 53, 57], [6, 1.8, 48, 53, 55]]
	},
	dancehall: {
		name: 'Riddim bounce', bpm: 102, swing: false, voice: 'square', drums: { kicks: [0, 3, 4, 7], snares: [2, 6] },
		guide: 'The kick and bass lock onto beats one and four while the snare answers on two and six. Nothing else competes, so the voice would sit on top of the track.',
		lead: [0, 0, 70, 0, 69, 0, 0, 0, 0, 0, 70, 0, 72, 0, 69, 0], bass: [34, 0, 0, 34, 34, 0, 0, 34, 36, 0, 0, 36, 36, 0, 0, 34],
		chords: [[.5, .2, 58, 62, 65], [3.5, .2, 58, 62, 65], [4.5, .2, 60, 63, 67], [7.5, .2, 58, 62, 65]]
	},
	milrock: {
		name: 'Five-four cells', bpm: 136, swing: false, voice: 'triangle',
		guide: 'Two short clean figures share a bar of five beats. The guitar and bass enter at different points in the grouping, so the bar keeps slipping under the foot.',
		lead: [64, 0, 71, 0, 67, 64, 0, 71, 0, 67, 0, 64, 67, 0, 71, 0], bass: [40, 0, 0, 47, 0, 40, 0, 0, 47, 0, 43, 0, 0, 40, 0, 0],
		chords: [[0, .45, 55, 59, 64], [2.5, .45, 55, 59, 64], [5, .45, 52, 55, 60]]
	},
	mento: {
		name: 'Rumba box and strum', bpm: 104, swing: false, voice: 'triangle',
		guide: 'A plucked bass steps around the beat while short offbeat strums leave room for a melodic answer.',
		lead: [67, 0, 64, 0, 62, 64, 0, 67, 69, 0, 67, 0, 64, 62, 60, 0],
		bass: [36, 0, 0, 43, 0, 36, 0, 43, 41, 0, 0, 48, 0, 43, 0, 36],
		chords: [[.5, .2, 52, 55, 60], [1.5, .2, 52, 55, 60], [3.5, .2, 52, 55, 60], [4.5, .2, 53, 57, 60], [6.5, .2, 55, 59, 62], [7.5, .2, 52, 55, 60]]
	},
	country: {
		name: 'Bass note and strum', bpm: 100, swing: false, voice: 'triangle',
		guide: 'Alternate the root and fifth in the bass, with a light chord strum between bass notes.',
		lead: [0, 0, 67, 69, 71, 0, 74, 0, 72, 0, 69, 0, 71, 69, 67, 0],
		bass: [43, 0, 0, 0, 38, 0, 0, 0, 48, 0, 0, 0, 43, 0, 0, 0],
		chords: [[1, .4, 55, 59, 62], [3, .4, 55, 59, 62], [5, .4, 55, 60, 64], [7, .4, 55, 59, 62]]
	},
	bluegrass: {
		name: 'Cross-string roll', bpm: 152, swing: false, voice: 'triangle',
		guide: 'Hear the high note recur as the picked figure crosses strings. The short backbeat chords suggest a mandolin chop.',
		lead: [67, 71, 79, 74, 71, 79, 67, 74, 72, 76, 79, 76, 67, 71, 79, 74],
		bass: [43, 0, 0, 0, 38, 0, 0, 0, 48, 0, 0, 0, 43, 0, 0, 0],
		chords: [[1, .15, 55, 59, 62], [3, .15, 55, 59, 62], [5, .15, 55, 60, 64], [7, .15, 55, 59, 62]]
	},
	son: {
		name: 'Three-two son clave', bpm: 96, swing: false, voice: 'triangle',
		drums: { kicks: [0, 2.5, 4, 6.5], snares: [0, 1.5, 3, 5, 6] },
		guide: 'The short percussion hits sketch three-two clave. Listen for the bass anticipating the next bar.',
		lead: [64, 0, 67, 69, 0, 67, 0, 64, 0, 65, 0, 67, 65, 0, 62, 0],
		bass: [0, 0, 0, 43, 0, 0, 0, 43, 0, 0, 0, 38, 0, 0, 0, 36],
		chords: [[.5, .3, 52, 55, 60], [2, .3, 55, 60, 64], [4.5, .3, 53, 55, 59], [6, .3, 55, 59, 62]]
	},
	salsa: {
		name: 'Clave and piano montuno', bpm: 112, swing: false, voice: 'triangle',
		drums: { kicks: [0, 2.5, 4, 6.5], snares: [0, 1.5, 3, 5, 6] },
		guide: 'Compare the same clave with a busier piano figure. Some chord strikes land before the beat they suggest.',
		lead: [0, 72, 0, 76, 74, 0, 72, 74, 0, 71, 0, 74, 77, 0, 74, 72],
		bass: [36, 0, 0, 43, 0, 0, 0, 43, 0, 0, 0, 38, 0, 0, 0, 36],
		chords: [[.5, .22, 52, 55, 60], [1.5, .22, 55, 60, 64], [2.5, .22, 52, 55, 60], [3.5, .22, 53, 55, 59], [4.5, .22, 55, 59, 62], [5.5, .22, 53, 55, 59], [6.5, .22, 55, 59, 62], [7.5, .22, 52, 55, 60]]
	},
	honkytonk: {
		name: 'Two-beat shuffle', bpm: 116, swing: true, voice: 'triangle',
		drums: { kicks: [0, 2, 4, 6], snares: [1, 3, 5, 7] },
		guide: 'A swung two-beat pulse leaves space for the melody. The bass marks the strong beats while short chords and a high answer suggest piano and steel fills.',
		lead: [0, 67, 0, 69, 71, 0, 69, 67, 0, 64, 67, 0, 69, 67, 64, 0],
		bass: [43, 0, 0, 0, 38, 0, 0, 0, 48, 0, 0, 0, 43, 0, 0, 0],
		chords: [[1, .32, 55, 59, 62], [3, .32, 55, 59, 62], [5, .32, 55, 60, 64], [7, .32, 55, 59, 62]]
	},
	outlaw: {
		name: 'Loose backbeat', bpm: 104, swing: false, voice: 'sawtooth',
		drums: { kicks: [0, 2, 4, 6], snares: [1, 3, 5, 7] },
		guide: 'A plain electric-band backbeat holds a low, unhurried melody. The short, slightly rough phrases leave room for a vocal and guitar fills.',
		lead: [52, 0, 55, 0, 57, 0, 55, 52, 0, 52, 0, 55, 57, 55, 52, 0],
		bass: [40, 0, 0, 0, 45, 0, 0, 0, 47, 0, 0, 0, 45, 0, 0, 0],
		chords: [[0, .7, 52, 59], [2, .65, 55, 62], [4, .7, 57, 64], [6, .65, 55, 62]]
	},
	countryrock: {
		name: 'Twang over a backbeat', bpm: 112, swing: false, voice: 'triangle',
		drums: backbeatDrums,
		guide: 'A steady rock backbeat carries an open major-key progression. A bright, recurring guitar-like melody and held chords suggest the blend of country twang and a full band.',
		lead: [67, 0, 71, 0, 74, 0, 71, 67, 69, 0, 72, 0, 76, 0, 72, 69],
		bass: [43, 0, 0, 0, 38, 0, 0, 0, 48, 0, 0, 0, 43, 0, 0, 0],
		chords: [[0, .8, 55, 59, 62], [2, .8, 55, 60, 64], [4, .8, 55, 59, 62], [6, .8, 55, 60, 64]]
	},
	altcountry: {
		name: 'Roots into indie rock', bpm: 96, swing: false, voice: 'sawtooth',
		drums: { kicks: [0, 3, 4, 6], snares: [1, 3, 5, 7] },
		guide: 'A spare first bar opens into a louder chord sequence. Keep the measured pulse as the guitar line grows from a small roots figure into a rougher band sound.',
		lead: [52, 0, 55, 0, 57, 0, 55, 0, 59, 59, 57, 55, 52, 52, 55, 57],
		bass: [40, 0, 0, 0, 45, 0, 0, 0, 47, 47, 47, 47, 45, 45, 43, 43],
		chords: [[0, .7, 52, 59], [2, .7, 55, 62], [4, .8, 55, 59, 62], [6, .8, 53, 57, 60]]
	},
	danzon: {
		name: 'Cinquillo sketch', bpm: 96, swing: false, voice: 'triangle',
		drums: { kicks: [0, 2, 4, 6], snares: [0, .5, .75, 1.25, 1.5, 2, 2.5, 2.75, 3.25, 3.5, 4, 4.5, 4.75, 5.25, 5.5, 6, 6.5, 6.75, 7.25, 7.5] },
		guide: 'A synthesized sketch of the five-hit cinquillo figure. The snare marks its accents, not the timbre of a charanga percussion section.',
		lead: [67, 0, 69, 71, 72, 0, 71, 69, 67, 0, 64, 67, 69, 0, 67, 0],
		bass: [36, 0, 0, 0, 43, 0, 0, 0, 41, 0, 0, 0, 43, 0, 0, 0],
		chords: [[0, .7, 60, 64, 67], [2, .7, 59, 62, 67], [4, .7, 60, 65, 69], [6, .7, 59, 62, 67]]
	},
	mambo: {
		name: 'Mambo riff', bpm: 120, swing: false, voice: 'triangle',
		drums: { kicks: [0, 2.5, 4, 6.5], snares: [0, 1.5, 3, 5, 6] },
		guide: 'A short horn-like riff answers a syncopated piano figure. The synthesized snare sketches three-two clave; compare the same accents in Son cubano.',
		lead: [0, 72, 0, 76, 0, 79, 76, 0, 0, 74, 77, 0, 76, 0, 72, 0],
		bass: [0, 0, 0, 43, 0, 0, 0, 43, 0, 0, 0, 38, 0, 0, 0, 36],
		chords: [[.5, .2, 52, 55, 60], [1.5, .2, 55, 60, 64], [3, .2, 52, 55, 60], [4.5, .2, 53, 57, 60], [6, .2, 55, 59, 62], [7.5, .2, 52, 55, 60]]
	},
	chachacha: {
		name: 'Triple-step sketch', bpm: 112, swing: false, voice: 'triangle',
		drums: { kicks: [0, 2, 4, 6], snares: [1, 3, 3.5, 4, 5, 7, 7.5] },
		guide: 'Three short snare hits across the bar line suggest the cha-cha-chá step. This is a simplified electronic sketch, not a güiro or timbales transcription.',
		lead: [72, 0, 74, 76, 0, 77, 76, 0, 74, 0, 72, 69, 0, 71, 72, 0],
		bass: [36, 0, 0, 0, 43, 0, 0, 0, 41, 0, 0, 0, 43, 0, 0, 0],
		chords: [[0, .5, 60, 64, 67], [2, .5, 60, 64, 67], [4, .5, 60, 65, 69], [6, .5, 59, 62, 67]]
	},
	acidhouse: {
		name: 'Resonant bass pulse', bpm: 124, swing: false, voice: 'square', drums: floorDrums,
		guide: 'A steady four-on-the-floor kick anchors a repeating low line with accents and rests. The square-wave lead only sketches a resonant 303 contour; filter movement is suggested, not synthesized.',
		lead: [52, 55, 58, 55, 52, 0, 58, 60, 52, 55, 58, 62, 60, 58, 55, 0],
		bass: [28, 0, 28, 0, 31, 0, 28, 0, 28, 0, 33, 0, 31, 0, 28, 0],
		chords: [[1.5, .18, 55, 62], [5.5, .18, 57, 64]]
	},
	deephouse: {
		name: 'Warm seventh-chord loop', bpm: 118, swing: false, voice: 'triangle', drums: floorDrums,
		guide: 'A four-on-the-floor kick holds a rounded, lightly syncopated bass groove beneath warm seventh chords. Short upper notes land in the gaps; small changes keep the loop deep without a large build.',
		lead: [0, 69, 0, 72, 74, 0, 72, 0, 0, 67, 0, 71, 72, 0, 69, 0],
		bass: [38, 0, 45, 0, 41, 0, 48, 0, 38, 0, 45, 0, 43, 0, 50, 0],
		chords: [[0, 1.7, 50, 53, 57, 60], [2, .7, 53, 57, 60, 64], [4, 1.7, 48, 52, 55, 59], [6, .7, 53, 57, 60, 64]]
	},
	ukgarage: {
		name: 'Garage shuffle', bpm: 132, swing: true, voice: 'triangle',
		drums: { kicks: [0, 1.5, 2, 4, 5.5, 6], snares: [1, 3, 5, 7] },
		guide: 'The kick skips between quarter-note positions while the snare holds a clear backbeat. Swung offbeat notes and short chord stabs suggest the shuffled garage feel in a compact two-bar sketch.',
		lead: [0, 67, 0, 70, 72, 0, 70, 0, 0, 65, 0, 69, 70, 0, 67, 0],
		bass: [36, 0, 0, 43, 0, 36, 0, 41, 36, 0, 0, 45, 0, 38, 0, 43],
		chords: [[.5, .24, 60, 64, 67], [2.5, .2, 62, 65, 69], [4.5, .24, 60, 64, 67], [6.5, .2, 62, 65, 69]]
	},
	twostep: {
		name: 'Skipped-kick shuffle', bpm: 132, swing: true, voice: 'triangle',
		drums: { kicks: [0, 2.5, 4.5, 6.5], snares: [1, 3, 5, 7] },
		guide: 'The snare keeps beats two and four while the kick skips across the grid, giving the loop a broken, half-time lilt. The sparse chord answers leave the bass and gaps in the beat exposed.',
		lead: [0, 0, 67, 0, 0, 70, 0, 0, 0, 65, 0, 0, 69, 0, 67, 0],
		bass: [36, 0, 0, 43, 0, 0, 41, 0, 38, 0, 0, 45, 0, 0, 43, 0],
		chords: [[1.5, .18, 60, 64, 67], [3.5, .18, 62, 65, 69], [5.5, .18, 60, 64, 67], [7.5, .18, 62, 65, 69]]
	},
	trance: {
		name: 'Arpeggio and lift', bpm: 132, swing: false, voice: 'sawtooth', drums: floorDrums,
		guide: 'A four-on-the-floor kick anchors a repeating minor-key arpeggio beneath a sustained pad chord. This two-bar study sketches trance’s melodic pulse; it does not try to reproduce a long filter build.',
		lead: [62, 65, 69, 65, 62, 65, 69, 72, 62, 65, 69, 65, 64, 67, 71, 74],
		bass: [38, 0, 38, 0, 38, 0, 38, 0, 36, 0, 36, 0, 43, 0, 43, 0],
		chords: [[0, 3.8, 50, 53, 57, 62], [4, 3.8, 48, 52, 55, 60]]
	},
	cooljazz: {
		name: 'Restrained Bbmaj7', bpm: 108, swing: true, voice: 'triangle',
		drums: { kicks: [0, 4], snares: [1, 3, 5, 7] },
		guide: 'A relaxed Bbmaj9–Gm7–Cm7–F9 cycle leaves open air around the melody. The light kick on beat one and steady snare sketch a brushed swing pulse rather than real brush timbre.',
		lead: [0, 62, 65, 0, 69, 0, 67, 65, 0, 0, 67, 65, 62, 0, 60, 0],
		bass: [46, 0, 43, 0, 41, 0, 40, 0, 39, 0, 43, 0, 41, 0, 45, 0],
		chords: [[0, 1.8, 53, 57, 60, 62], [2, 1.5, 55, 58, 62], [4, 1.8, 55, 58, 60, 63], [6, 1.4, 57, 60, 63, 65]]
	},
	hardbop: {
		name: 'Bluesy turnaround', bpm: 156, swing: true, voice: 'triangle',
		drums: { kicks: [0, 2.5, 4, 6], snares: [1, 3, 5, 6.75, 7] },
		guide: 'An F minor blues phrase swings hard over a walking bass and an extra late-bar snare accent. Short comped chords punch underneath the call-and-response melody.',
		lead: [65, 0, 68, 70, 71, 70, 68, 0, 0, 65, 68, 72, 70, 68, 65, 0],
		bass: [41, 0, 44, 0, 46, 0, 47, 0, 48, 0, 44, 0, 41, 0, 36, 0],
		chords: [[0, .7, 56, 60, 63], [2.5, .5, 56, 58, 61], [4, .7, 56, 60, 63], [6, .8, 58, 60, 64]]
	},
	modaljazz: {
		name: 'Dorian plane', bpm: 132, swing: true, voice: 'triangle',
		drums: { kicks: [0, 4], snares: [1, 3, 5, 7] },
		guide: 'Both bars remain inside a single D Dorian mode instead of racing through chord changes. Two stacked fourths answer a calm walking bass and a spacious top line.',
		lead: [0, 0, 69, 0, 72, 0, 74, 76, 0, 0, 74, 0, 72, 69, 67, 0],
		bass: [38, 0, 40, 0, 41, 0, 43, 0, 45, 0, 43, 0, 41, 0, 40, 0],
		chords: [[2.5, .5, 52, 57, 62, 67], [3, 1.4, 50, 55, 60, 65], [6.5, .5, 52, 57, 62, 67], [7, .9, 50, 55, 60, 65]]
	},
	souljazz: {
		name: 'Organ-trio groove', bpm: 116, swing: true, voice: 'sine',
		drums: { kicks: [0, 2, 4, 6.5], snares: [1, 3, 5, 7] },
		guide: 'Warm dominant-seventh chords sit over a swinging bass line and a gospel-tinged backbeat. Sine waves suggest the round sustain of a tonewheel organ without rotary-speaker modulation.',
		lead: [0, 65, 68, 70, 0, 68, 65, 61, 0, 65, 68, 70, 73, 70, 68, 0],
		bass: [46, 0, 48, 0, 50, 0, 46, 44, 39, 0, 43, 0, 41, 0, 44, 0],
		chords: [[0, 1.6, 56, 58, 62, 65], [2, 1.4, 56, 58, 62, 65], [4, 1.6, 55, 58, 61, 63], [6, 1.5, 57, 60, 63, 65]]
	},
	postpunk: {
		name: 'Bass-led drive', bpm: 134, swing: false, voice: 'square',
		guide: 'Constant straight eighth notes in the bass carry the hook across a D minor figure. Clipped offbeat chord jabs and a sparse lead leave stark space between accents.',
		lead: [0, 0, 69, 0, 0, 0, 65, 0, 0, 0, 72, 0, 0, 69, 64, 0],
		bass: [38, 38, 45, 38, 43, 38, 41, 40, 38, 38, 48, 45, 43, 41, 40, 36],
		chords: [[.5, .2, 62, 65, 69], [2.5, .2, 60, 64, 69], [4.5, .2, 62, 65, 69], [6.5, .2, 60, 64, 67]]
	},
	shoegaze: {
		name: 'Gliding wall of chords', bpm: 110, swing: false, voice: 'sawtooth',
		drums: { kicks: [0, 1.5, 2, 4, 5.5, 6], snares: [1, 3, 5, 7] },
		guide: 'Sustained major-seventh chords hold for two full beats each under a drifting upper line. The sawtooth waves sketch the dense harmony without synthesizing fuzz or reverse-reverb pedals.',
		lead: [71, 0, 0, 75, 73, 0, 0, 71, 68, 0, 0, 71, 66, 0, 0, 0],
		bass: [40, 0, 40, 40, 37, 0, 37, 37, 33, 0, 33, 33, 35, 0, 35, 35],
		chords: [[0, 1.9, 52, 56, 59, 63], [2, 1.9, 49, 52, 56, 59], [4, 1.9, 52, 57, 61, 64], [6, 1.9, 54, 59, 63, 66]]
	},
	thrash: {
		name: 'Phrygian gallop', bpm: 196, swing: false, voice: 'sawtooth',
		drums: { kicks: [0, .5, 2, 2.5, 4, 4.5, 6, 6.5], snares: [1, 3, 5, 7] },
		guide: 'Rapid paired kicks push a low E pedal riff accented by the flat second and tritone. Unison bass and lead lock onto the fast straight-eighth pulse.',
		lead: [40, 40, 41, 40, 40, 43, 40, 41, 40, 40, 46, 40, 45, 40, 43, 41],
		bass: [28, 28, 29, 28, 28, 31, 28, 29, 28, 28, 34, 28, 33, 28, 31, 29],
		chords: [[0, .4, 40, 47], [1, .4, 41, 48], [2.5, .4, 43, 50], [5, .4, 46, 53], [6, .4, 45, 52], [7, .4, 43, 50]]
	},
	doom: {
		name: 'Crushing half-time', bpm: 68, swing: false, voice: 'sawtooth',
		drums: { kicks: [0, 3.5, 4], snares: [2, 6] },
		guide: 'Low downtuned power chords ring across two full beats while the snare strikes only on beat three. The wide spacing gives the slow descending figure its heavy crawl.',
		lead: [36, 0, 0, 0, 42, 0, 41, 0, 39, 0, 0, 0, 38, 0, 36, 0],
		bass: [24, 0, 0, 0, 30, 0, 29, 0, 27, 0, 0, 0, 26, 0, 24, 0],
		chords: [[0, 1.9, 36, 43, 48], [2, 1.8, 42, 49, 54], [4, 1.9, 39, 46, 51], [6, 1.8, 38, 45, 50]]
	},
	dubstep: {
		name: 'Half-step sub drop', bpm: 140, swing: false, voice: 'sine',
		drums: { kicks: [0, 3.5, 4, 6.75], snares: [2, 6] },
		guide: 'At 140 BPM the single snare on beat three creates a spacious half-time pulse. Deep sub-bass notes and a fading chord repeat sketch the layout without real LFO wobble filtering.',
		lead: [0, 0, 0, 0, 0, 0, 72, 0, 0, 0, 0, 0, 0, 0, 75, 0],
		bass: [29, 0, 0, 0, 0, 0, 32, 0, 29, 0, 0, 0, 27, 0, 25, 0],
		chords: [[0, 1.2, 53, 56, 60], [2, .25, 60, 63, 68], [2.75, .15, 63, 68], [6, .25, 58, 63, 67]]
	},
	boombap: {
		name: 'Dusty head-nod', bpm: 92, swing: false, voice: 'triangle',
		drums: { kicks: [0, 1.75, 2.5, 4, 6.5], snares: [1, 3, 5, 7] },
		guide: 'Syncopated kicks tuck in around firm snares on beats two and four. Short minor-seventh chord chops and a sparse motif sketch a sliced jazz-record loop.',
		lead: [0, 0, 72, 0, 0, 71, 69, 0, 0, 0, 69, 0, 0, 67, 64, 0],
		bass: [33, 0, 0, 33, 0, 36, 0, 0, 38, 0, 0, 38, 0, 40, 0, 0],
		chords: [[0, .45, 57, 60, 64, 67], [1.75, .35, 57, 60, 64, 67], [4, .45, 53, 57, 60, 64], [6.5, .4, 52, 56, 59, 62]]
	},
	neosoul: {
		name: 'Swung ninth chords', bpm: 84, swing: true, voice: 'sine',
		drums: { kicks: [0, 2.5, 4, 5.75], snares: [1, 3, 5, 7] },
		guide: 'Swung offbeat kicks lean loosely into warm C minor ninth and F minor seventh chords. The sine-wave study sketches the relaxed pocket and extended harmony without real micro-timing drag.',
		lead: [0, 67, 70, 0, 74, 72, 0, 0, 0, 70, 67, 0, 63, 67, 0, 0],
		bass: [36, 0, 0, 39, 0, 43, 0, 0, 41, 0, 0, 44, 0, 43, 39, 0],
		chords: [[0, 1.8, 51, 55, 58, 62], [2.5, 1.3, 53, 56, 60, 63], [4, 1.8, 56, 60, 63, 67], [6, 1.5, 55, 58, 62, 65]]
	},
	boogiewoogie: {
		name: 'Eight-to-the-bar bass', bpm: 136, swing: true, voice: 'triangle',
		guide: 'A rolling swung left-hand bass climbs and falls continuously in C7 while short right-hand chords punch above it. Traditional boogie-woogie is solo piano; the light drums simply hold the pulse.',
		lead: [64, 67, 0, 67, 70, 67, 64, 0, 64, 67, 72, 67, 70, 67, 64, 0],
		bass: [36, 36, 40, 40, 43, 43, 45, 43, 36, 40, 43, 45, 46, 45, 43, 40],
		chords: [[0, .4, 52, 55, 58], [1.5, .35, 52, 55, 58], [3, .4, 53, 57, 60], [4, .4, 52, 55, 58], [5.5, .35, 52, 55, 58], [7, .4, 52, 55, 58]]
	}
};

function patternDrums(score) {
	return score.drums || backbeatDrums;
}

if (typeof module !== 'undefined' && module.exports) module.exports = { patternScores, patternDrums };
