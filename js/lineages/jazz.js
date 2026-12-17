// owns: Jazz lineage records and their reference slugs
// edit for: jazz catalogue entries, studies and instruments
const jazzLineage = [
	{
		file: 2, id: 'jazz', name: 'Jazz', wiki: 'Jazz', parent: null, influences: [['blues', 'Blues phrasing and forms became part of the early jazz repertoire.']], family: 'jazz', date: 'c. 1900', place: 'New Orleans, US',
		shift: 'Early New Orleans jazz brought together blues, ragtime, brass-band marches and dance music. A swinging pulse and improvised lines let each player reshape the melody in real time.',
		core: ['Trumpet', 'Piano', 'Upright bass'], optional: ['Saxophone', 'Clarinet', 'Drums', 'Trombone'], techniques: ['Improvisation', 'Swing feel', 'Syncopation'], traits: ['Ensemble', 'Improvised'],
		landmark: { title: 'West End Blues', wiki: 'West_End_Blues', artist: 'Louis Armstrong', ensemble: 'and His Hot Five', artistWiki: 'Louis_Armstrong', year: '1928', note: 'Listen for the opening trumpet cadenza, then the shift into ensemble time.' },
		study: { title: 'C Jam Blues', wiki: 'C_Jam_Blues', artist: 'Duke Ellington', artistWiki: 'Duke_Ellington', year: '1942', note: 'Use the two-note head to practice swing articulation and a twelve-bar chorus.' }
	},
	{
		file: 3, id: 'swing', name: 'Swing', wiki: 'Swing_music', parent: 'jazz', influences: [], family: 'jazz', date: '1930s', place: 'United States',
		shift: 'Swing scaled the jazz conversation up to big bands. Arranged riffs pass between brass and reeds over a steady four-beat dance pulse.',
		core: ['Brass', 'Saxophones', 'Rhythm section'], optional: ['Clarinet', 'Voice', 'Vibraphone'], techniques: ['Section riffs', 'Walking bass', 'Four-to-the-bar comping'], traits: ['Big band', 'Dance music'],
		landmark: { title: 'One O’Clock Jump', wiki: 'One_O%27Clock_Jump', artist: 'Count Basie', ensemble: 'and His Orchestra', artistWiki: 'Count_Basie', year: '1937', note: 'Follow the short riffs as they move from one section of the band to another.' },
		study: { title: 'In the Mood', wiki: 'In_the_Mood', artist: 'Glenn Miller', ensemble: 'and His Orchestra', artistWiki: 'Glenn_Miller', year: '1939', note: 'Start with the opening riff and keep its accents buoyant against the beat.' }
	},
	{
		file: 4, id: 'bebop', name: 'Bebop', wiki: 'Bebop', parent: 'jazz', family: 'jazz', date: '1940s', place: 'New York City, US',
		influences: [['swing', 'Broke out of swing band harmony and rhythm sections into fast, soloist-led small combos.']],
		shift: 'Bebop put the small combo and its soloists in the foreground. Fast, angular lines outline changing chords while drums punctuate rather than simply mark time.',
		core: ['Saxophone', 'Trumpet', 'Rhythm section'], optional: ['Guitar', 'Vibraphone'], techniques: ['Chromatic approach notes', 'Chord-tone targeting', 'Offbeat accents'], traits: ['Small combo', 'Improvised'],
		landmark: { title: 'Ko-Ko', artist: 'Charlie Parker', artistWiki: 'Charlie_Parker', year: '1945', note: 'Trace the long alto phrases across the rapid chord changes.' },
		study: { title: 'Now’s the Time', wiki: 'Now%27s_the_Time_(composition)', artist: 'Charlie Parker', artistWiki: 'Charlie_Parker', year: '1945', note: 'Learn the blues head slowly, then connect each chord with a short improvised line.' }
	},
	{
		file: 13, id: 'fusion', name: 'Jazz fusion', short: 'Fusion', aliases: ['fusion', 'jazz rock'], wiki: 'Jazz_fusion', parent: 'bebop', family: 'jazz', date: 'Late 1960s', place: 'United States',
		influences: [
			['rock', 'Brought distorted guitars, loud drums and rock song lengths into an improvised setting.'],
			['funk', 'Added a syncopated electric bass and a static groove that soloists could stretch over.'],
			['soul', 'Contributed electric piano tone, riff-based heads and a danceable pulse.']
		],
		shift: 'Fusion kept bebop’s harmony and improvisation but plugged it in. Electric piano, distorted guitar and funk bass carry long solos over rock rhythms and odd meters.',
		core: ['Keyboards', 'Electric guitar', 'Electric bass'], optional: ['Drums', 'Saxophone', 'Trumpet', 'Synthesizer'], techniques: ['Extended solo forms', 'Odd meters', 'Electric comping'], traits: ['Improvised', 'Electric'],
		landmark: { title: 'Bitches Brew', wiki: 'Bitches_Brew', artist: 'Miles Davis', artistWiki: 'Miles_Davis', year: '1970', note: 'Notice how the pulse stays vague while the electric keyboards circle the same few chords.' },
		study: { title: 'Chameleon', wiki: 'Chameleon_(composition)', artist: 'Herbie Hancock', artistWiki: 'Herbie_Hancock', year: '1973', note: 'Learn the bass riff and the four-bar synth melody before trying a solo over them.' }
	},
	{
		file: 50, id: 'cooljazz', name: 'Cool jazz', wiki: 'Cool_jazz', parent: 'bebop', family: 'jazz', date: 'Late 1940s', place: 'New York & California, US',
		influences: [['swing', 'Kept swing’s relaxed phrasing and arranged ensemble blend rather than bebop’s breakneck attack.']],
		shift: 'Cool jazz pulled back from bebop’s speed and heat toward lighter tone, softer dynamics and carefully arranged counterpoint. Horns blend with minimal vibrato while the rhythm section leaves open air around the line.',
		core: ['Trumpet', 'Alto saxophone', 'Upright bass', 'Drums'], optional: ['Piano', 'Trombone', 'Vibraphone'],
		techniques: ['Light vibrato', 'Contrapuntal arranging', 'Brushed swing'], traits: ['Restrained', 'Arranged'],
		landmark: { title: 'Boplicity', artist: 'Miles Davis', artistWiki: 'Miles_Davis', year: '1949', note: 'Hear how the nonet voices the horns like a single soft instrument rather than a row of competing soloists.' },
		study: { title: 'Take Five', wiki: 'Take_Five', artist: 'Dave Brubeck', ensemble: 'Quartet', artistWiki: 'Dave_Brubeck', year: '1959', note: 'Count three plus two through each bar while keeping the ride pulse light and unhurried.' }
	},
	{
		file: 51, id: 'hardbop', name: 'Hard bop', wiki: 'Hard_bop', parent: 'bebop', family: 'jazz', date: 'Mid-1950s', place: 'East Coast United States',
		influences: [
			['blues', 'Kept earthy blue notes and twelve-bar forms at the heart of the written themes.'],
			['rhythm', 'Brought a heavier, dance-ready backbeat and gospel-rooted chord hits into the small combo.']
		],
		shift: 'Hard bop answered bebop’s complexity and cool jazz’s reserve with grit and swing. Tenor saxophone, trumpet and piano drive blues- and gospel-colored melodies over a fuller bass and assertive, punchy drums.',
		core: ['Trumpet', 'Tenor saxophone', 'Piano', 'Upright bass', 'Drums'], optional: ['Trombone', 'Electric guitar'],
		techniques: ['Blues-inflected heads', 'Driving ride swing', 'Gospel call and response'], traits: ['Small combo', 'Soul-influenced'],
		landmark: { title: 'Moanin’', wiki: 'Moanin%27_(song)', artist: 'Art Blakey', ensemble: 'and the Jazz Messengers', artistWiki: 'Art_Blakey', year: '1959', note: 'Follow the piano’s short opening phrase and the horns answering it before the full swing locks in.' },
		study: { title: 'Blue Train', artist: 'John Coltrane', artistWiki: 'John_Coltrane', year: '1958', note: 'Learn the minor-blues riff head in unison first, then keep the swung phrasing punchy without rushing.' }
	},
	{
		file: 52, id: 'modaljazz', name: 'Modal jazz', wiki: 'Modal_jazz', parent: 'bebop', family: 'jazz', date: 'Late 1950s', place: 'New York City, US',
		influences: [['cooljazz', 'Shared its spacious, understated pacing and calm tone so a single harmony could breathe.']],
		shift: 'Instead of racing through a new chord every two beats as in bebop, modal jazz stays on one scale or mode for long stretches. Soloists build lines horizontally from melody and rhythm rather than outlining dense changes.',
		core: ['Trumpet', 'Tenor saxophone', 'Piano', 'Upright bass', 'Drums'], optional: ['Alto saxophone', 'Electric guitar'],
		techniques: ['Modal improvisation', 'Quartal voicings', 'Static pedal harmony'], traits: ['Spacious', 'Improvised'],
		landmark: { title: 'So What', wiki: 'So_What_(Miles_Davis_composition)', artist: 'Miles Davis', artistWiki: 'Miles_Davis', year: '1959', note: 'Notice how sixteen bars stay in D Dorian before the same two-chord piano answer shifts up a single half step.' },
		study: { title: 'Impressions', artist: 'John Coltrane', artistWiki: 'John_Coltrane', year: '1963', note: 'Stay inside one Dorian scale and create contrast through rhythm, register and rests instead of changing chords.' }
	},
	{
		file: 53, id: 'souljazz', name: 'Soul jazz', wiki: 'Soul_jazz', parent: 'hardbop', family: 'jazz', date: 'Late 1950s–60s', place: 'United States',
		influences: [['soul', 'Drew directly on soul’s church-rooted organ swells, repeating grooves and earthy vocal phrasing.']],
		shift: 'Soul jazz centered the combo around the Hammond organ, letting its left hand or foot pedals take over the walking bass. Bluesy, riff-based themes and a warm gospel backbeat make the groove immediately danceable.',
		core: ['Organ', 'Tenor saxophone', 'Drums'], optional: ['Electric guitar', 'Leslie speaker', 'Trumpet', 'Electric bass'],
		techniques: ['Organ bass pedals', 'Bluesy riff heads', 'Shuffle groove'], traits: ['Groove-led', 'Gospel-influenced'],
		landmark: { title: 'Back at the Chicken Shack', wiki: 'Back_at_the_Chicken_Shack', artist: 'Jimmy Smith', year: '1963', note: 'Hear how the organ carries both the bass line and sustained chords while leaving room for the saxophone and guitar.' },
		study: { title: 'Mercy, Mercy, Mercy', wiki: 'Mercy,_Mercy,_Mercy', artist: 'Cannonball Adderley', artistWiki: 'Cannonball_Adderley', year: '1966', note: 'Keep the four-bar gospel chord figure warm and even before adding short bluesy fills between phrases.' }
	}
];

if (typeof module !== 'undefined' && module.exports) module.exports = jazzLineage;
