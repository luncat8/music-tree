// owns: Stable Audio 3 instrumental prompts, one per genre
// edit for: Stable Audio wording, durations and step counts
const stableAudioPrompts = [
	{
		genre_id: 'blues', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Blues, Instruments: Acoustic guitar, Slide guitar, Harmonica, Upright bass. A raw Delta blues shuffle at 92 BPM, recorded close and dry like a 1930s field session. Bent-note guitar and harmonica trade short call-and-response phrases over a swung twelve-bar pulse, with a walking upright bass underneath. Ends clean on the downbeat. Length: 30 seconds'
	},
	{
		genre_id: 'jazz', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Jazz, Instruments: Trumpet, Piano, Upright bass, Drums, Saxophone. A warm New Orleans jazz combo at 120 BPM in a small club room. Swung ride cymbal and walking upright bass carry improvised trumpet lines over piano comping, with saxophone answering in short phrases. Ends on a held chord. Length: 30 seconds'
	},
	{
		genre_id: 'swing', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Swing, Instruments: Brass, Saxophones, Piano, Upright bass, Drums. A 1930s big-band dance tune at 144 BPM with a steady four-beat pulse. Arranged brass and reed riffs pass between sections over walking bass and four-to-the-bar comping. Ends with a short riff tag. Length: 30 seconds'
	},
	{
		genre_id: 'bebop', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Bebop, Genre: Jazz, Instruments: Alto saxophone, Trumpet, Piano, Upright bass, Drums. A fast 1940s New York small-combo tune at 172 BPM. Angular saxophone and trumpet lines outline changing chords with chromatic approach notes while drums punctuate with offbeat accents. Ends abruptly on the downbeat. Length: 30 seconds'
	},
	{
		genre_id: 'rhythm', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Rhythm and blues, Instruments: Upright bass, Drums, Saxophone, Electric guitar, Piano. A 1940s dance-floor R&B groove at 108 BPM. Boogie upright bass and a firm backbeat drive short saxophone riffs that answer clipped guitar and piano punches. Ends clean on the backbeat. Length: 30 seconds'
	},
	{
		genre_id: 'soul', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Soul, Instruments: Electric piano, Bass guitar, Drums, Horns, Organ. A gospel-influenced soul groove at 82 BPM with sustained electric piano chords. Melodic bass walks ahead of the beat while horn punches and organ swells answer in the gaps. Ends on a held chord. Length: 30 seconds'
	},
	{
		genre_id: 'funk', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Funk, Instruments: Electric bass, Electric guitar, Drums, Clavinet, Horns. A tight funk vamp at 104 BPM built on sixteenth-note syncopation. Slapped bass and muted guitar circle a strong first beat with clavinet stabs and short horn hits in the spaces. Ends on the downbeat. Length: 30 seconds'
	},
	{
		genre_id: 'rock', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Rock, Instruments: Electric guitar, Bass guitar, Drums, Piano. A 1950s rock and roll instrumental at 132 BPM. A memorable distorted guitar riff with double-stops drives over a firm backbeat, with piano adding short fills. Ends with a riff stop. Length: 30 seconds'
	},
	{
		genre_id: 'metal', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Heavy metal, Instruments: Distorted electric guitar, Bass guitar, Drums. A dark late-1960s heavy metal riff at 98 BPM. Downtuned palm-muted guitar and bass reinforce a single line with sustained power chords and a tritone edge. Ends on a sustained chord. Length: 30 seconds'
	},
	{
		genre_id: 'punk', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Punk rock, Instruments: Electric guitar, Bass guitar, Drums. A fast punk instrumental at 174 BPM. Relentless downpicked power chords over straight eighth notes give a small set of chords hard momentum. Ends abruptly. Length: 30 seconds'
	},
	{
		genre_id: 'disco', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Disco, Instruments: Electric bass, Drums, Strings, Electric guitar, Horns. A late-1970s disco groove at 118 BPM. Four-on-the-floor kick and octave bass hold a long pulse while strings sweep and rhythm guitar chops on the offbeats. Ends with a groove stop. Length: 30 seconds'
	},
	{
		genre_id: 'hiphop', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Hip-hop, Instruments: Drum machine, Sampler, Turntables, Electric bass, Synthesizer. A 1970s Bronx breakbeat loop at 96 BPM. A funk drum break repeats under sampled fragments, scratch textures and a short bass riff. Ends clean on the loop. Length: 30 seconds'
	},
	{
		genre_id: 'fusion', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Jazz fusion, Genre: Jazz, Instruments: Electric piano, Electric guitar, Electric bass, Drums, Synthesizer. An electric jazz-fusion vamp at 128 BPM. Distorted guitar and electric piano carry long improvised lines over funk bass and rock drums in an uneven meter. Ends on a vamp hit. Length: 30 seconds'
	},
	{
		genre_id: 'altrock', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Alternative rock, Instruments: Electric guitar, Bass guitar, Drums, Keyboards. An alternative rock instrumental at 124 BPM that moves from a quiet jangling verse figure to a loud full-band chorus. Alternate tunings and loud-quiet dynamics shape the contrast. Ends loud. Length: 30 seconds'
	},
	{
		genre_id: 'house', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: House, Instruments: Drum machine, Synthesizer, Piano, Sampler. A Chicago warehouse house groove at 122 BPM. A steady four-on-the-floor kick carries offbeat piano stabs and a repeating bass line with layered loops. Ends with a kick stop. Length: 30 seconds'
	},
	{
		genre_id: 'techno', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Techno, Instruments: Drum machine, Synthesizer, Sequencer, Sampler. A Detroit techno pulse at 132 BPM. A constant kick sets the grid for clipped synth sequences, filter sweeps and layered percussion that shift without a verse or chorus. Ends with a pulse stop. Length: 30 seconds'
	},
	{
		genre_id: 'dnb', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Drum and bass, Instruments: Sampler, Synthesizer, Sequencer, Drum machine. A drum and bass break at 172 BPM. Sliced drum breaks slip between deep sub-bass notes while a held synth chord hangs over the edits. Ends on a break hit. Length: 30 seconds'
	},
	{
		genre_id: 'grunge', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Grunge, Instruments: Fuzz electric guitar, Bass guitar, Drums. A Pacific Northwest grunge riff at 112 BPM. Murky Drop D fuzz guitar opens sparse, then stacks into heavy power chords with abrupt loud-quiet changes. Ends heavy. Length: 30 seconds'
	},
	{
		genre_id: 'hardcore', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Breakbeat hardcore, Instruments: Sampler, Synthesizer, Drum machine, Piano. A UK rave hardcore groove at 148 BPM. A sped-up four-on-the-floor kick shares space with layered sampled breaks, bright piano stabs and abrupt edits. Ends abruptly. Length: 30 seconds'
	},
	{
		genre_id: 'jungle', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Jungle, Instruments: Sampler, Synthesizer, Sequencer, Turntables. A jungle break at 160 BPM. Fast shifting sliced drums with snare rolls sit over deep dub bass that feels half as fast. Ends on a bass hit. Length: 30 seconds'
	},
	{
		genre_id: 'ska', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Ska, Instruments: Acoustic guitar, Upright bass, Drums, Horns, Piano. A Kingston ska dance tune at 128 BPM. Walking upright bass on all four beats while guitar and piano strike short offbeat skank chords and horns answer with riffs. Ends with a skank stop. Length: 30 seconds'
	},
	{
		genre_id: 'rocksteady', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Rocksteady, Instruments: Electric bass, Electric guitar, Drums, Piano, Horns. A mid-1960s rocksteady groove at 84 BPM. A melodic electric bass leaves gaps then fills them with repeating lines while offbeat skank chords and horn stabs answer. Ends clean. Length: 30 seconds'
	},
	{
		genre_id: 'reggae', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Reggae, Instruments: Electric bass, Drums, Electric guitar, Organ, Horns. A reggae one-drop groove at 76 BPM. The kick skips beat one and lands with the snare on three while melodic bass and offbeat skank guitar circle an organ bubble. Ends on a drop hit. Length: 30 seconds'
	},
	{
		genre_id: 'dub', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Dub, Genre: Reggae, Instruments: Electric bass, Drums, Electric guitar, Tape echo. A dub version at 76 BPM built from a reggae backing track. The mixing desk cuts voices and instruments, pushes bass forward and sends lone hits into tape echo and spring reverb. Ends with an echo tail. Length: 30 seconds'
	},
	{
		genre_id: 'motown', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Motown, Genre: Soul, Instruments: Bass guitar, Drums, Tambourine, Piano, Tenor saxophone, Strings. A bright Motown groove at 124 BPM. Tambourine on every backbeat, a melodic bass line that walks ahead of the chord and short horn and string answers keep the track moving. Ends bright. Length: 30 seconds'
	},
	{
		genre_id: 'psyc', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Psychedelic rock, Instruments: Electric guitar, Bass guitar, Drums, Keyboards, Effects pedals. A mid-1960s psychedelic rock passage at 108 BPM. A modal drone holds while feedback, tape effects and studio processing stretch the groove into a drifting texture. Ends fading. Length: 30 seconds'
	},
	{
		genre_id: 'prog', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Progressive rock, Instruments: Keyboards, Electric guitar, Bass guitar, Drums, Synthesizer, Flute. A progressive rock theme at 126 BPM in changing meters. Keyboard-led sections develop a theme that guitar restates later over organ pads and flute lines. Ends on the restated theme. Length: 30 seconds'
	},
	{
		genre_id: 'dnb_pop', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Drum and bass, Instruments: Sampler, Synthesizer, Sequencer, Piano. An atmospheric drum and bass groove at 174 BPM. Long filtered chords and reverb-soaked breaks sit over a deep slow sub-bass, feeling open rather than frantic. Ends soft. Length: 30 seconds'
	},
	{
		genre_id: 'triphop', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Trip-hop, Instruments: Sampler, Drums, Piano, Electric bass, Turntables. A Bristol trip-hop loop at 88 BPM. Dusty sampled chords, a heavy slow backbeat and vinyl crackle make the loop feel like a room rather than a dance floor. Ends on the loop. Length: 30 seconds'
	},
	{
		genre_id: 'dancehall', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Dancehall, Instruments: Drums, Electric bass, Drum machine, Synthesizer. A Kingston dancehall riddim at 102 BPM. Drum and bass carry everything with heavy sub-bass and a bouncing pattern that leaves space on top. Ends on a bounce hit. Length: 30 seconds'
	},
	{
		genre_id: 'milrock', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Math rock, Instruments: Electric guitar, Bass guitar, Drums. A math rock instrumental at 136 BPM. Short clean guitar and bass figures repeat in odd groupings with tapping and arpeggios while the bar keeps slipping. Ends on a cell hit. Length: 30 seconds'
	},
	{
		genre_id: 'mento', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Mento, Instruments: Banjo, Acoustic guitar, Rumba box, Percussion. A Jamaican mento dance tune at 104 BPM. Acoustic banjo and guitar play offbeat strums over a plucked rumba-box bass and light percussion. Ends with a strum stop. Length: 30 seconds'
	},
	{
		genre_id: 'country', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Country, Instruments: Acoustic guitar, Fiddle, Banjo, Harmonica. An early country instrumental at 100 BPM. Alternating bass notes and strums support fiddle lines and harmonica answers in a plain acoustic recording. Ends clean. Length: 30 seconds'
	},
	{
		genre_id: 'bluegrass', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Bluegrass, Instruments: Banjo, Mandolin, Fiddle, Acoustic guitar, Upright bass. A fast bluegrass instrumental at 152 BPM. Three-finger banjo rolls, mandolin chops and fiddle breaks trade over upright bass and brisk guitar. Ends on a break hit. Length: 30 seconds'
	},
	{
		genre_id: 'son', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Son cubano, Instruments: Tres guitar, Bongos, Claves, Trumpet. A Cuban son instrumental at 96 BPM. Tres repeats short figures against three-two son clave, bongos and syncopated bass with trumpet answers. Ends on a clave hit. Length: 30 seconds'
	},
	{
		genre_id: 'salsa', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Salsa, Instruments: Piano, Congas, Horns, Claves, Bongos. A New York salsa dance groove at 112 BPM. Repeating piano montuno figures, congas and clave drive brass riffs arranged for dancers. Ends on a montuno hit. Length: 30 seconds'
	},
	{
		genre_id: 'honkytonk', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Honky-tonk, Genre: Country, Instruments: Electric guitar, Upright bass, Drums, Piano, Fiddle, Pedal steel guitar. A 1940s honky-tonk dance tune at 116 BPM. Clipped two-beat upright bass leaves room for piano, fiddle and pedal steel fills in a rowdy barroom recording. Ends with a fill stop. Length: 30 seconds'
	},
	{
		genre_id: 'outlaw', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Outlaw country, Genre: Country, Instruments: Electric guitar, Bass guitar, Drums, Fiddle, Pedal steel guitar. A 1970s outlaw country groove at 104 BPM. A loose electric band with rough arrangements, fiddle and pedal steel answers over a plain backbeat. Ends clean. Length: 30 seconds'
	},
	{
		genre_id: 'countryrock', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Country rock, Instruments: Electric guitar, Bass guitar, Drums, Pedal steel guitar, Piano. A late-1960s country rock groove at 112 BPM. Twang guitar and pedal steel keep country colors audible over a full electric rock backbeat. Ends bright. Length: 30 seconds'
	},
	{
		genre_id: 'altcountry', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Alternative country, Instruments: Electric guitar, Bass guitar, Drums, Acoustic guitar, Fiddle. An alternative country groove at 96 BPM. Roots instrumentation and dynamic guitar arrangements move from a spare opening into a rougher indie-rock band sound. Ends loud. Length: 30 seconds'
	},
	{
		genre_id: 'danzon', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Danzón, Instruments: Flute, Violin, Timbales, Piano, Upright bass, Güiro. A Cuban danzón charanga at 96 BPM. Flute and violins carry composed themes over piano, bass and cinquillo percussion, alternating measured sections with livelier passages. Ends on the theme. Length: 30 seconds'
	},
	{
		genre_id: 'mambo', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Mambo, Instruments: Piano, Timbales, Brass, Saxophones, Congas. A mambo dance groove at 120 BPM. Syncopated brass and reed riffs answer piano montuno over timbales, congas and upright bass. Ends on a riff hit. Length: 30 seconds'
	},
	{
		genre_id: 'chachacha', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Cha-cha-chá, Instruments: Violin, Flute, Güiro, Piano, Timbales. A Havana cha-cha-chá charanga at 112 BPM. Clear violin and flute melodies ride a triple-step feel over güiro, piano and timbales. Ends clean. Length: 30 seconds'
	},
	{
		genre_id: 'chicagoblues', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Chicago blues, Genre: Blues, Instruments: Electric guitar, Harmonica, Drums, Upright bass, Piano. A 1940s Chicago blues shuffle at 96 BPM. Amplified guitar and harmonica trade short answers over bass and drums with stop-time gaps. Ends on an answer hit. Length: 30 seconds'
	},
	{
		genre_id: 'acidhouse', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Acid house, Genre: House, Instruments: Drum machine, Synthesizer, Sequencer. A lean Chicago acid-house loop at 124 BPM. A four-on-the-floor kick locks to a squelchy 303-style bass sequence with sliding notes, accented rests and a resonant filter that opens gradually. Sparse claps and bright offbeat hats mark the groove; keep the loop hypnotic and end with a clean beat cut. Length: 30 seconds'
	},
	{
		genre_id: 'deephouse', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Deep house, Genre: House, Instruments: Drum machine, Electric bass, Electric piano, Synthesizer. A late-night Chicago deep-house groove at 118 BPM. A soft four-on-the-floor kick supports rounded syncopated bass, warm seventh-chord electric piano and a filtered pad that drifts in and out. Let small changes in tone deepen the patient loop instead of building to a large drop. End while the groove is still moving. Length: 30 seconds'
	},
	{
		genre_id: 'ukgarage', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: UK garage, Genre: House, Instruments: Drum machine, Synthesizer, Electric bass, Electric piano. A late-1990s London UK-garage groove at 132 BPM. Shuffled hi-hats and a clipped clap ride above a buoyant, syncopated kick; deep sub-bass answers bright piano and organ stabs. Keep the swing loose, the low end tight and the phrases short, like a DJ-ready two-bar loop. End with a full-groove stop. Length: 30 seconds'
	},
	{
		genre_id: 'twostep', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: 2-step garage, Genre: UK garage, Instruments: Drum machine, Synthesizer, Electric bass, Sampler. A late-1990s British 2-step garage groove at 132 BPM. Syncopated kicks skip across a crisp clap on beats two and four, with shuffled hats and deep sub-bass; a sparse electric-piano phrase answers only in the gaps. Preserve the swung, broken pulse instead of a continuous four-on-the-floor kick. End on a clipped downbeat. Length: 30 seconds'
	},
	{
		genre_id: 'trance', sample_id: 'main', seconds: 30, steps: 8,
		text: 'TrackType: Music, VocalType: Instrumental, Genre: Trance, Genre: Techno, Instruments: Drum machine, Synthesizer, Sequencer, Electric bass. An early-1990s European trance progression at 132 BPM. A firm four-on-the-floor kick and pulsing offbeat bass anchor a repeating arpeggiated synth figure beneath a wide minor-key pad. Over a 16-bar rise, open the filter and add layers gradually, then return to the hook without a sudden festival-style drop. End on a held chord. Length: 30 seconds'
	}
];

if (typeof module !== 'undefined' && module.exports) module.exports = stableAudioPrompts;
