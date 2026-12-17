// owns: ACE Music Flash instrumental captions, one per genre
// edit for: ACE Music Flash wording, durations and lyrics
const aceMusicFlashPrompts = [
	{
		genre_id: 'blues', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental Delta blues at 92 BPM. Acoustic guitar, slide guitar, harmonica and upright bass trade bent-note call-and-response phrases over a swung twelve-bar shuffle, raw and close-mic\'d like a 1930s field recording, ending clean on the downbeat.'
	},
	{
		genre_id: 'jazz', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental New Orleans jazz at 120 BPM. Trumpet leads with improvised lines over piano comping, walking upright bass and brushed drums, with saxophone answering in short phrases, warm and roomy like a small club, ending on a held chord.'
	},
	{
		genre_id: 'swing', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental 1930s big-band swing at 144 BPM. Brass and saxophone sections trade arranged riffs over walking bass, piano and a steady four-to-the-bar drum pulse, bright dance-hall energy, ending with a short riff tag.'
	},
	{
		genre_id: 'bebop', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental bebop jazz at 172 BPM. Alto saxophone and trumpet race through angular chromatic lines over piano, walking upright bass and ride-cymbal drums with offbeat accents, fast and tense small-combo feel, ending abruptly on the downbeat.'
	},
	{
		genre_id: 'rhythm', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental 1940s rhythm and blues at 108 BPM. Boogie upright bass and a firm backbeat drive short saxophone riffs answered by clipped electric guitar and piano punches, lively dance-floor groove, ending clean on the backbeat.'
	},
	{
		genre_id: 'soul', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental soul at 82 BPM. Sustained electric piano chords and a melodic bass guitar move ahead of the beat while horn punches and organ swells answer in the gaps, warm gospel-tinged feel with a slow steady groove, ending on a held chord.'
	},
	{
		genre_id: 'funk', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental funk at 104 BPM. Slapped electric bass and muted rhythm guitar lock into a tight sixteenth-note vamp with clavinet stabs and short horn hits around a strong downbeat, dry and punchy pocket groove, ending on the one.'
	},
	{
		genre_id: 'rock', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental 1950s rock and roll at 132 BPM. Distorted electric guitar carries a catchy riff with double-stops over a firm backbeat, bass guitar and piano driving short fills, bright and raw live-room energy, ending with a riff stop.'
	},
	{
		genre_id: 'metal', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental late-1960s heavy metal at 98 BPM. Downtuned distorted electric guitar and bass reinforce a dark palm-muted riff with sustained power chords and a tritone edge over heavy drums, ominous and weighty, ending on a sustained chord.'
	},
	{
		genre_id: 'punk', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental punk rock at 174 BPM. Relentless downpicked electric guitar power chords, bass and hard-hitting drums charge through a small set of changes at full speed, rough and urgent garage sound, ending abruptly.'
	},
	{
		genre_id: 'disco', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental late-1970s disco at 118 BPM. Four-on-the-floor kick and octave electric bass hold a long dance pulse while strings sweep and rhythm guitar chops on the offbeats with bright horn accents, glossy club mix, ending with a groove stop.'
	},
	{
		genre_id: 'hiphop', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental 1970s hip-hop breakbeat at 96 BPM. A funk drum break loops under sampled fragments, turntable scratches and a short electric bass riff with sparse synth hits, dusty and punchy boom-bap feel, ending clean on the loop.'
	},
	{
		genre_id: 'fusion', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental jazz fusion at 128 BPM. Electric piano and distorted electric guitar trade long improvised lines over funk bass and rock drums in a shifting meter, bright electric studio sound with rising intensity, ending on a vamp hit.'
	},
	{
		genre_id: 'altrock', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental alternative rock at 124 BPM. Jangling electric guitar and keyboards start sparse and quiet, then crash into a loud distorted chorus with bass and drums, raw indie dynamics from soft to heavy, ending loud.'
	},
	{
		genre_id: 'house', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental Chicago house at 122 BPM. A steady four-on-the-floor drum machine kick carries offbeat piano stabs, a repeating synth bass line and layered sampler loops, warm warehouse club mix with hypnotic momentum, ending with a kick stop.'
	},
	{
		genre_id: 'techno', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental Detroit techno at 132 BPM. A relentless drum machine kick anchors clipped synth sequences, filter sweeps and shifting metallic percussion with no verse or chorus, cold machine pulse building tension, ending with a pulse stop.'
	},
	{
		genre_id: 'dnb', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental drum and bass at 172 BPM. Chopped breakbeat drums slip and shuffle over deep sub-bass notes while a sustained synth chord hangs above the edits, dark and pressurized club sound, ending on a break hit.'
	},
	{
		genre_id: 'grunge', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental grunge at 112 BPM. Murky fuzz electric guitar in drop tuning opens sparse and dragging, then slams into heavy power chords with bass and drums in abrupt loud-quiet shifts, thick and dirty mix, ending heavy.'
	},
	{
		genre_id: 'hardcore', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental UK breakbeat hardcore at 148 BPM. A sped-up four-on-the-floor kick collides with layered sampled breakbeats, bright piano stabs and rave synth hits with abrupt edits, frantic and euphoric warehouse energy, ending abruptly.'
	},
	{
		genre_id: 'jungle', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental jungle at 160 BPM. Fast sliced breakbeats with rapid snare rolls tumble over deep rolling dub bass that moves at half-time, with chopped samples and echo, dark sound-system pressure, ending on a bass hit.'
	},
	{
		genre_id: 'ska', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental Jamaican ska at 128 BPM. Walking upright bass on every beat while acoustic guitar and piano chop bright offbeat skanks, with punchy horn riffs and lively drums, upbeat Kingston dance-hall feel, ending with a skank stop.'
	},
	{
		genre_id: 'rocksteady', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental rocksteady at 84 BPM. Melodic electric bass leaves space then fills it with repeating lines while electric guitar and piano play offbeat skanks and horns answer with short stabs, relaxed mid-1960s Jamaican groove, ending clean.'
	},
	{
		genre_id: 'reggae', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental reggae at 76 BPM. One-drop drums place the kick and snare on beat three while melodic electric bass and offbeat skank guitar circle a bubbling organ, warm and spacious roots groove, ending on a drop hit.'
	},
	{
		genre_id: 'dub', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental dub reggae at 76 BPM. A stripped reggae backing track with heavy bass and drums pushed forward while guitar and organ fragments drop in and out through tape echo and spring reverb, deep spacious mix with drifting echoes, ending with an echo tail.'
	},
	{
		genre_id: 'motown', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental Motown soul at 124 BPM. Tambourine hits every backbeat over a melodic bass guitar that walks ahead of the chords, with piano, baritone saxophone and string answers keeping the groove bright and driving, polished pop-soul production, ending bright.'
	},
	{
		genre_id: 'psyc', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental psychedelic rock at 108 BPM. Electric guitar drifts through modal riffs with feedback and tape-echo effects over bass, drums and swirling keyboards, hazy and hypnotic studio texture that slowly intensifies, ending with a fading echo.'
	},
	{
		genre_id: 'prog', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental progressive rock at 126 BPM. Keyboards lead a shifting odd-meter theme that electric guitar restates over organ pads, bass, drums and flute lines, crisp and dramatic studio arrangement building through sections, ending on the restated theme.'
	},
	{
		genre_id: 'dnb_pop', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental atmospheric drum and bass at 174 BPM. Reverb-soaked breakbeats and deep slow sub-bass sit beneath long filtered piano chords and airy synth pads, spacious and melancholic rather than frantic, ending soft.'
	},
	{
		genre_id: 'triphop', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental trip-hop at 88 BPM. A dusty sampled piano loop and heavy slow backbeat roll over deep electric bass with vinyl crackle and subtle turntable texture, moody and cinematic downtempo atmosphere, ending on the loop.'
	},
	{
		genre_id: 'dancehall', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental dancehall at 102 BPM. A sparse digital riddim built on punchy drum machine hits and heavy sub-bass with a bouncing offbeat synth stab, roomy and bass-forward Kingston sound with space on top, ending on a bounce hit.'
	},
	{
		genre_id: 'milrock', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental math rock at 136 BPM. Clean electric guitar and bass interlock in tight odd-grouped figures with tapping and angular arpeggios while drums accent the shifting counts, precise and restless, ending on a sharp unison hit.'
	},
	{
		genre_id: 'mento', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental Jamaican mento at 104 BPM. Acoustic banjo and guitar trade bright offbeat strums over a plucked rumba box bass and light hand percussion, rustic and playful acoustic dance feel, ending with a strum stop.'
	},
	{
		genre_id: 'country', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental early country at 100 BPM. Acoustic guitar drives alternating bass notes and strums while fiddle carries the melody and harmonica answers in short phrases, plain and close-mic\'d front-porch recording, ending clean.'
	},
	{
		genre_id: 'bluegrass', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental bluegrass at 152 BPM. Rapid three-finger banjo rolls, mandolin chops and fiddle breaks trade solos over upright bass and brisk acoustic guitar, bright and tight acoustic string-band drive, ending on a break hit.'
	},
	{
		genre_id: 'son', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental son cubano at 96 BPM. Tres guitar repeats syncopated figures against three-two clave, bongos and an anticipated bass line while trumpet answers in short phrases, warm and lively Havana ensemble feel, ending on a clave hit.'
	},
	{
		genre_id: 'salsa', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental New York salsa at 112 BPM. Piano montuno riffs lock with congas, bongos and clave while brass section punches sharp mambos over tumbao bass, hot and driving dance-floor energy, ending on a montuno hit.'
	},
	{
		genre_id: 'honkytonk', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental 1940s honky-tonk country at 116 BPM. Twangy electric guitar, piano, fiddle and pedal steel trade fills over a clipped two-beat upright bass and snare backbeat, rowdy barroom shuffle feel, ending with a fill stop.'
	},
	{
		genre_id: 'outlaw', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental 1970s outlaw country at 104 BPM. Gritty electric guitar, bass and drums lay down a loose backbeat while fiddle and pedal steel answer with rough-edged lines, dry roadhouse sound with unpolished swagger, ending clean.'
	},
	{
		genre_id: 'countryrock', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental late-1960s country rock at 112 BPM. Twangy electric guitar and pedal steel carry country licks over a full electric rock backbeat with bass, drums and piano, bright and open California studio blend, ending bright.'
	},
	{
		genre_id: 'altcountry', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental alternative country at 96 BPM. Acoustic guitar and fiddle open spare and rootsy, then electric guitars, bass and drums push into a rougher indie-rock swell, raw and dynamic with shifting intensity, ending loud.'
	},
	{
		genre_id: 'danzon', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental Cuban danzón at 96 BPM. Flute and violins carry elegant composed melodies over piano, upright bass, timbales and güiro in a measured charanga rhythm, refined ballroom feel that brightens into a livelier passage, ending on the theme.'
	},
	{
		genre_id: 'mambo', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental mambo at 120 BPM. Syncopated brass and saxophone riffs fire back and forth over piano montuno, congas, timbales and upright bass, bold and brassy big-band dance energy, ending on a riff hit.'
	},
	{
		genre_id: 'chachacha', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental Cuban cha-cha-chá at 112 BPM. Flute and violins play clear lilting melodies over güiro, piano and timbales with a light triple-step feel, elegant Havana charanga groove, ending clean.'
	},
	{
		genre_id: 'chicagoblues', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental Chicago blues at 96 BPM. Amplified electric guitar and harmonica trade biting call-and-response phrases over upright bass, piano and drums with tight stop-time breaks, gritty electric club sound, ending on an answer hit.'
	},
	{
		genre_id: 'acidhouse', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental Chicago acid house at 124 BPM. A steady four-on-the-floor kick anchors a repeating 303-style synth-bass line with sliding notes and resonant filter sweeps, while sparse claps and bright offbeat hats mark the groove. Keep it lean, hypnotic and raw, ending with a clean beat cut.'
	},
	{
		genre_id: 'deephouse', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental Chicago deep house at 118 BPM. A soft four-on-the-floor kick holds a patient groove beneath rounded syncopated bass, warm electric-piano seventh chords and filtered pads that drift in and out. Keep the changes subtle and the mix spacious rather than building to a large drop; end on the groove.'
	},
	{
		genre_id: 'ukgarage', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental late-1990s UK garage at 132 BPM. A buoyant syncopated kick and crisp clap sit beneath shuffled hi-hats; deep sub-bass answers bright electric-piano and organ stabs in short phrases. Keep the swing loose and the low end controlled, like a DJ-ready London club loop, ending with a tight stop.'
	},
	{
		genre_id: 'twostep', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental late-1990s 2-step garage at 132 BPM. Syncopated kicks skip across a crisp clap backbeat, with shuffled hi-hats and deep sub-bass; a sparse electric-piano motif answers only in the gaps. Preserve the swung, broken pulse instead of a continuous four-on-the-floor kick, ending on a clipped downbeat.'
	},
	{
		genre_id: 'trance', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental early-1990s European trance at 132 BPM. A firm four-on-the-floor kick and pulsing offbeat bass support a looping arpeggiated synth melody and wide sustained minor-key pads. Let the filter and layers rise gradually into a melodic release, then return to the motif; use a spacious, luminous club mix and end on a held chord.'
	},
	{
		genre_id: 'cooljazz', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental late-1940s cool jazz at 108 BPM. Muted trumpet and airy alto saxophone weave restrained, contrapuntal lines with minimal vibrato over a walking upright bass, brushed swing drums and sparse piano voicings. Keep the dynamics hushed and unhurried in a warm dry studio room, ending softly on a held major-ninth chord.'
	},
	{
		genre_id: 'hardbop', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental mid-1950s hard bop jazz at 156 BPM. Punchy trumpet and warm tenor saxophone trade earthy blues-inflected phrases above deep walking upright bass, driving ride-cymbal swing and gospel-tinged piano comping with crisp snare accents. Lively, close-mic\'d East Coast studio energy, ending sharply on a unison turnaround hit.'
	},
	{
		genre_id: 'modaljazz', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental late-1950s modal jazz at 132 BPM anchored on a single D Dorian mode. Walking upright bass and crisp ride cymbal leave wide room for sparse stacked-fourth piano chords while muted trumpet and tenor saxophone explore calm, unhurried horizontal melodies without rapid chord changes. Spacious resonant acoustic mix, ending on a lingering quartal chord.'
	},
	{
		genre_id: 'souljazz', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental late-1950s soul jazz at 116 BPM. A warm tonewheel organ through a rotary speaker drives both the walking bass and sustained gospel seventh chords while tenor saxophone plays a bluesy riff melody and clean hollow-body guitar comps over a shuffling drum backbeat. Rich, buoyant club-room groove, ending on a ringing organ chord.'
	},
	{
		genre_id: 'postpunk', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental late-1970s British post-punk at 134 BPM. A prominent, chorus-tinged bass guitar carries a relentless melodic eighth-note hook while bright, angular electric guitar stabs slice through stark empty space over crisp echoing drums and a faint cold synth pad. Dry, tense mix with dub-influenced room depth, ending abruptly on a clipped snare.'
	},
	{
		genre_id: 'shoegaze', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental early-1990s shoegaze at 110 BPM. Layered electric guitars soaked in thick fuzz, shimmering chorus and cavernous reverse reverb merge into a gliding wall of sustained major-seventh chords above warm bass and steady driving drums. Dreamy, enveloping stereo wash with soft edges, ending fading into a luminous reverb tail.'
	},
	{
		genre_id: 'thrash', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental early-1980s thrash metal at 196 BPM. Razor-tight double-tracked distorted guitars tear through a fast palm-muted chromatic riff locked to clanking bass guitar, relentless double-kick drums and snapping snare hits. Cutting, dry, aggressive production with zero muddy reverb, ending on a sudden unison power-chord stop.'
	},
	{
		genre_id: 'doom', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental mid-1980s doom metal at 68 BPM. Heavily downtuned electric guitar and thick bass saturate the room with slow, crushing fuzz power chords while sparse half-time drums drop a booming kick on beat one and a cavernous snare on beat three. Dark, brooding weight with long natural decay, ending on a slowly fading low chord.'
	},
	{
		genre_id: 'dubstep', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental early-2000s South London dubstep at 140 BPM in a sparse half-time pulse. A crisp kick hits beat one and a lone echoing snare lands on beat three, opening dark space for deep, undulating sub-bass and eerie minor-key synth plucks trailing into dub tape delay. Heavy sound-system low end without harsh distortion, ending on an echo tail.'
	},
	{
		genre_id: 'boombap', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental 1990s East Coast boom bap hip-hop at 92 BPM. A punchy acoustic-style kick and a cracking dry snare carry a head-nodding groove around chopped dusty jazz piano chords, subtle muted horn stabs and deep round bass with light vinyl crackle. Gritty, raw hardware-sampler texture with crisp swing, ending clean on the snare.'
	},
	{
		genre_id: 'neosoul', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental 1990s neo-soul at 84 BPM. Warm electric piano with gentle tremolo voices lush extended ninth and minor-seventh chords over a round melodic electric bass, clean subtle guitar swells and dry live drums playing a loose behind-the-beat pocket. Intimate, analog and unhurried studio groove, ending softly on a sustained ninth chord.'
	},
	{
		genre_id: 'boogiewoogie', sample_id: 'main', duration: 30, lyrics: '',
		caption: 'Instrumental 1920s boogie-woogie blues at 136 BPM on a solo weathered upright piano. The left hand drives a relentless swung eight-to-the-bar bass ostinato across a twelve-bar blues while the right hand sparkles with syncopated chord stabs, blue-note riffs and brisk tremolos. Lively wooden room sound, ending on a classic cascading turnaround.'
	}
];

if (typeof module !== 'undefined' && module.exports) module.exports = aceMusicFlashPrompts;
