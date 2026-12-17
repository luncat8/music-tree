// owns: YuE2 instrumental style prompts, one per genre
// edit for: YuE2 wording and lyric placeholders
const yue2Prompts = [
	{
		genre_id: 'blues', sample_id: 'main', lyrics: '',
		style: 'English, Delta blues, instrumental, no vocals, acoustic guitar, slide guitar, harmonica, upright bass, raw intimate field recording, 92 BPM'
	},
	{
		genre_id: 'jazz', sample_id: 'main', lyrics: '',
		style: 'English, New Orleans jazz, instrumental, no vocals, trumpet, piano, upright bass, brushed drums, warm jazz-club recording, 120 BPM'
	},
	{
		genre_id: 'swing', sample_id: 'main', lyrics: '',
		style: 'English, swing big band, instrumental, no vocals, brass, saxophones, piano, walking upright bass, dance-hall energy, 144 BPM'
	},
	{
		genre_id: 'bebop', sample_id: 'main', lyrics: '',
		style: 'English, bebop jazz, instrumental, no vocals, alto saxophone, trumpet, piano, upright bass, fast angular small combo, 172 BPM'
	},
	{
		genre_id: 'rhythm', sample_id: 'main', lyrics: '',
		style: 'English, rhythm and blues, instrumental, no vocals, upright bass, drums, saxophone, electric guitar, boogie backbeat, 108 BPM'
	},
	{
		genre_id: 'soul', sample_id: 'main', lyrics: '',
		style: 'English, soul, instrumental, no vocals, electric piano, bass guitar, drums, horns, warm gospel-influenced groove, 82 BPM'
	},
	{
		genre_id: 'funk', sample_id: 'main', lyrics: '',
		style: 'English, funk, instrumental, no vocals, electric bass, electric guitar, drums, clavinet, tight pocket groove, 104 BPM'
	},
	{
		genre_id: 'rock', sample_id: 'main', lyrics: '',
		style: 'English, rock and roll, instrumental, no vocals, electric guitar, bass guitar, drums, piano, driving backbeat, 132 BPM'
	},
	{
		genre_id: 'metal', sample_id: 'main', lyrics: '',
		style: 'English, heavy metal, instrumental, no vocals, distorted electric guitar, bass guitar, drums, dark downtuned riff, 98 BPM'
	},
	{
		genre_id: 'punk', sample_id: 'main', lyrics: '',
		style: 'English, punk rock, instrumental, no vocals, electric guitar, bass guitar, drums, fast downstroke drive, 174 BPM'
	},
	{
		genre_id: 'disco', sample_id: 'main', lyrics: '',
		style: 'English, disco, instrumental, no vocals, electric bass, drums, strings, electric guitar, four-on-the-floor groove, 118 BPM'
	},
	{
		genre_id: 'hiphop', sample_id: 'main', lyrics: '',
		style: 'English, hip-hop, instrumental, no vocals, drum machine, sampler, turntables, electric bass, breakbeat loop, 96 BPM'
	},
	{
		genre_id: 'fusion', sample_id: 'main', lyrics: '',
		style: 'English, jazz fusion, instrumental, no vocals, electric piano, electric guitar, electric bass, drums, electric vamp, 128 BPM'
	},
	{
		genre_id: 'altrock', sample_id: 'main', lyrics: '',
		style: 'English, alternative rock, instrumental, no vocals, electric guitar, bass guitar, drums, keyboards, loud-quiet dynamics, 124 BPM'
	},
	{
		genre_id: 'house', sample_id: 'main', lyrics: '',
		style: 'English, house, instrumental, no vocals, drum machine, synthesizer, piano, sampler, offbeat club groove, 122 BPM'
	},
	{
		genre_id: 'techno', sample_id: 'main', lyrics: '',
		style: 'English, techno, instrumental, no vocals, drum machine, synthesizer, sequencer, sampler, sequenced pulse, 132 BPM'
	},
	{
		genre_id: 'dnb', sample_id: 'main', lyrics: '',
		style: 'English, drum and bass, instrumental, no vocals, sampler, synthesizer, sequencer, drum machine, chopped break and sub-bass, 172 BPM'
	},
	{
		genre_id: 'grunge', sample_id: 'main', lyrics: '',
		style: 'English, grunge, instrumental, no vocals, fuzz electric guitar, bass guitar, drums, murky loud-quiet riff, 112 BPM'
	},
	{
		genre_id: 'hardcore', sample_id: 'main', lyrics: '',
		style: 'English, breakbeat hardcore, instrumental, no vocals, sampler, synthesizer, drum machine, piano, rave stabs, 148 BPM'
	},
	{
		genre_id: 'jungle', sample_id: 'main', lyrics: '',
		style: 'English, jungle, instrumental, no vocals, sampler, synthesizer, sequencer, turntables, sliced break and dub bass, 160 BPM'
	},
	{
		genre_id: 'ska', sample_id: 'main', lyrics: '',
		style: 'English, ska, instrumental, no vocals, acoustic guitar, upright bass, drums, horns, offbeat skank, 128 BPM'
	},
	{
		genre_id: 'rocksteady', sample_id: 'main', lyrics: '',
		style: 'English, rocksteady, instrumental, no vocals, electric bass, electric guitar, drums, piano, melodic bass groove, 84 BPM'
	},
	{
		genre_id: 'reggae', sample_id: 'main', lyrics: '',
		style: 'English, reggae, instrumental, no vocals, electric bass, drums, electric guitar, organ, one-drop groove, 76 BPM'
	},
	{
		genre_id: 'dub', sample_id: 'main', lyrics: '',
		style: 'English, dub, instrumental, no vocals, electric bass, drums, electric guitar, tape echo, spacious echo mix, 76 BPM'
	},
	{
		genre_id: 'motown', sample_id: 'main', lyrics: '',
		style: 'English, Motown soul, instrumental, no vocals, bass guitar, drums, tambourine, piano, bright melodic groove, 124 BPM'
	},
	{
		genre_id: 'psyc', sample_id: 'main', lyrics: '',
		style: 'English, psychedelic rock, instrumental, no vocals, electric guitar, bass guitar, drums, keyboards, modal drone and feedback, 108 BPM'
	},
	{
		genre_id: 'prog', sample_id: 'main', lyrics: '',
		style: 'English, progressive rock, instrumental, no vocals, keyboards, electric guitar, bass guitar, drums, odd-meter theme, 126 BPM'
	},
	{
		genre_id: 'dnb_pop', sample_id: 'main', lyrics: '',
		style: 'English, atmospheric drum and bass, instrumental, no vocals, sampler, synthesizer, sequencer, piano, spacious atmospheric break, 174 BPM'
	},
	{
		genre_id: 'triphop', sample_id: 'main', lyrics: '',
		style: 'English, trip-hop, instrumental, no vocals, sampler, drums, piano, electric bass, dusty slow loop, 88 BPM'
	},
	{
		genre_id: 'dancehall', sample_id: 'main', lyrics: '',
		style: 'English, dancehall, instrumental, no vocals, drums, electric bass, drum machine, synthesizer, riddim bounce, 102 BPM'
	},
	{
		genre_id: 'milrock', sample_id: 'main', lyrics: '',
		style: 'English, math rock, instrumental, no vocals, electric guitar, bass guitar, drums, odd-grouping riff, 136 BPM'
	},
	{
		genre_id: 'mento', sample_id: 'main', lyrics: '',
		style: 'English, mento, instrumental, no vocals, banjo, acoustic guitar, rumba box, percussion, acoustic dance pulse, 104 BPM'
	},
	{
		genre_id: 'country', sample_id: 'main', lyrics: '',
		style: 'English, country, instrumental, no vocals, acoustic guitar, fiddle, banjo, harmonica, alternating bass strum, 100 BPM'
	},
	{
		genre_id: 'bluegrass', sample_id: 'main', lyrics: '',
		style: 'English, bluegrass, instrumental, no vocals, banjo, mandolin, fiddle, acoustic guitar, fast rolling breaks, 152 BPM'
	},
	{
		genre_id: 'son', sample_id: 'main', lyrics: '',
		style: 'English, son cubano, instrumental, no vocals, tres guitar, bongos, claves, trumpet, son clave groove, 96 BPM'
	},
	{
		genre_id: 'salsa', sample_id: 'main', lyrics: '',
		style: 'English, salsa, instrumental, no vocals, piano, congas, horns, claves, montuno groove, 112 BPM'
	},
	{
		genre_id: 'honkytonk', sample_id: 'main', lyrics: '',
		style: 'English, honky-tonk, instrumental, no vocals, electric guitar, upright bass, drums, piano, two-beat shuffle, 116 BPM'
	},
	{
		genre_id: 'outlaw', sample_id: 'main', lyrics: '',
		style: 'English, outlaw country, instrumental, no vocals, electric guitar, bass guitar, drums, fiddle, loose backbeat, 104 BPM'
	},
	{
		genre_id: 'countryrock', sample_id: 'main', lyrics: '',
		style: 'English, country rock, instrumental, no vocals, electric guitar, bass guitar, drums, pedal steel guitar, twang backbeat, 112 BPM'
	},
	{
		genre_id: 'altcountry', sample_id: 'main', lyrics: '',
		style: 'English, alternative country, instrumental, no vocals, electric guitar, bass guitar, drums, acoustic guitar, roots indie groove, 96 BPM'
	},
	{
		genre_id: 'danzon', sample_id: 'main', lyrics: '',
		style: 'English, danzón, instrumental, no vocals, flute, violin, timbales, piano, charanga ballroom groove, 96 BPM'
	},
	{
		genre_id: 'mambo', sample_id: 'main', lyrics: '',
		style: 'English, mambo, instrumental, no vocals, piano, timbales, brass, saxophones, syncopated riff, 120 BPM'
	},
	{
		genre_id: 'chachacha', sample_id: 'main', lyrics: '',
		style: 'English, cha-cha-chá, instrumental, no vocals, violin, flute, güiro, piano, triple-step groove, 112 BPM'
	},
	{
		genre_id: 'chicagoblues', sample_id: 'main', lyrics: '',
		style: 'English, Chicago blues, instrumental, no vocals, electric guitar, harmonica, drums, upright bass, amplified stop-time groove, 96 BPM'
	},
	{
		genre_id: 'acidhouse', sample_id: 'main', lyrics: '',
		style: 'English, Chicago acid house, instrumental, no vocals, squelchy 303-style synth-bass sequence, sliding resonant notes, steady four-on-the-floor kick, sparse claps, bright offbeat hi-hat, raw hypnotic warehouse loop, 124 BPM'
	},
	{
		genre_id: 'deephouse', sample_id: 'main', lyrics: '',
		style: 'English, Chicago deep house, instrumental, no vocals, soft four-on-the-floor kick, rounded syncopated electric bass, warm electric-piano seventh chords, filtered synth pad, patient late-night club loop, subtle gradual changes, 118 BPM'
	},
	{
		genre_id: 'ukgarage', sample_id: 'main', lyrics: '',
		style: 'English, late-1990s UK garage, instrumental, no vocals, shuffled hi-hats, clipped clap backbeat, buoyant syncopated kick, deep sub-bass, bright electric-piano and organ stabs, loose swing and tight low end, London club mix, 132 BPM'
	},
	{
		genre_id: 'twostep', sample_id: 'main', lyrics: '',
		style: 'English, 2-step garage, instrumental, no vocals, broken syncopated kick, crisp clap on beats two and four, shuffled hi-hats, deep sub-bass, sparse electric-piano motif, roomy UK club production, skippy half-time lilt, 132 BPM'
	},
	{
		genre_id: 'trance', sample_id: 'main', lyrics: '',
		style: 'English, early-1990s trance, instrumental, no vocals, four-on-the-floor kick, pulsing offbeat bass, repeating arpeggiated analog-synth sequence, wide sustained minor-key pads, gradual filter build and melodic release, spacious European club mix, 132 BPM'
	},
	{
		genre_id: 'cooljazz', sample_id: 'main', lyrics: '',
		style: 'English, late-1940s cool jazz, instrumental, no vocals, muted trumpet, airy alto saxophone, minimal vibrato, walking upright bass, brushed drums, sparse soft piano voicings, relaxed contrapuntal arrangement, warm dry studio room, 108 BPM'
	},
	{
		genre_id: 'hardbop', sample_id: 'main', lyrics: '',
		style: 'English, mid-1950s hard bop jazz, instrumental, no vocals, punchy trumpet, warm tenor saxophone, gospel piano comping, deep walking upright bass, driving ride-cymbal swing, snappy snare accents, earthy blues-inflected quintet, lively studio mix, 156 BPM'
	},
	{
		genre_id: 'modaljazz', sample_id: 'main', lyrics: '',
		style: 'English, late-1950s modal jazz, instrumental, no vocals, muted trumpet, tenor saxophone, stacked-fourth piano chords, walking upright bass, crisp ride cymbal, single D Dorian mode, spacious horizontal improvisation, calm resonant acoustic room, 132 BPM'
	},
	{
		genre_id: 'souljazz', sample_id: 'main', lyrics: '',
		style: 'English, late-1950s soul jazz, instrumental, no vocals, warm Hammond organ with rotary speaker, organ bass line, bluesy tenor saxophone, clean hollow-body electric guitar, shuffling backbeat drums, gospel seventh chords, intimate club groove, 116 BPM'
	},
	{
		genre_id: 'postpunk', sample_id: 'main', lyrics: '',
		style: 'English, late-1970s British post-punk, instrumental, no vocals, driving melodic chorus bass guitar, sharp angular electric guitar stabs, crisp echoing drums, subtle cold synthesizer pad, stark negative space, dry tense dub-tinged mix, 134 BPM'
	},
	{
		genre_id: 'shoegaze', sample_id: 'main', lyrics: '',
		style: 'English, early-1990s shoegaze, instrumental, no vocals, layered electric guitars, thick fuzz, shimmering chorus, cavernous reverse reverb, gliding sustained major-seventh chords, steady driving drums, warm bass, dreamy enveloping wall of sound, 110 BPM'
	},
	{
		genre_id: 'thrash', sample_id: 'main', lyrics: '',
		style: 'English, early-1980s thrash metal, instrumental, no vocals, aggressive double-tracked distorted electric guitars, fast palm-muted chromatic riffs, clanking bass guitar, relentless double-kick drums, sharp snare, cutting dry precision mix, 196 BPM'
	},
	{
		genre_id: 'doom', sample_id: 'main', lyrics: '',
		style: 'English, mid-1980s doom metal, instrumental, no vocals, heavily downtuned distorted electric guitar, thick saturated fuzz bass, sparse crushing half-time drums, booming kick, cavernous snare on beat three, long sustained dark power chords, brooding weight, 68 BPM'
	},
	{
		genre_id: 'dubstep', sample_id: 'main', lyrics: '',
		style: 'English, early-2000s South London dubstep, instrumental, no vocals, deep undulating sub-bass, sparse half-time drums, lone echoing snare on beat three, crisp kick, eerie minor-key synth plucks, dub tape delay, dark spacious sound-system mix, 140 BPM'
	},
	{
		genre_id: 'boombap', sample_id: 'main', lyrics: '',
		style: 'English, 1990s East Coast boom bap hip-hop, instrumental, no vocals, punchy acoustic-style kick, cracking dry snare, chopped dusty jazz piano chords, muted horn stabs, deep round bass, subtle vinyl crackle, raw gritty sampler groove, 92 BPM'
	},
	{
		genre_id: 'neosoul', sample_id: 'main', lyrics: '',
		style: 'English, 1990s neo-soul, instrumental, no vocals, warm electric piano with tremolo, extended ninth and minor-seventh chords, round melodic electric bass, dry unquantized swung live drums, loose behind-the-beat pocket, intimate analog studio mix, 84 BPM'
	},
	{
		genre_id: 'boogiewoogie', sample_id: 'main', lyrics: '',
		style: 'English, 1920s boogie-woogie blues, instrumental, no vocals, solo weathered upright piano, relentless swung eight-to-the-bar left-hand bass ostinato, syncopated right-hand chord stabs, blue-note riffs and tremolos, lively wooden room acoustics, 136 BPM'
	}
];

if (typeof module !== 'undefined' && module.exports) module.exports = yue2Prompts;
