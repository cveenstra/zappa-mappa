// Twelve ways in. Each one is a short trip of three records, the easiest first.
// The third entry is the song that shows what the sentence means; without it the record's own first song is taken.
export const TASTES = [
  { id: 'guitar', name: 'Electric guitar', say: 'I want to hear him play.', trip: [
    ['hot-rats', 'Long, warm solos, and one tune you will hum all day.'],
    ['zoot', 'Two slow guitar pieces, Black Napkins and Zoot Allures, among his most beautiful.', 'Zoot Allures'],
    ['shut-up', 'Three records of nothing but solos. For when that is all you want.']] },
  { id: 'laugh', name: 'A good laugh', say: 'I want jokes, and I can take rude ones.', trip: [
    ['apostrophe', 'A dream about snow, a crooked guru and a talking dog. Mostly harmless.'],
    ['over-nite', 'A man who wants to grow dental floss in Montana. Most of the rest is ruder.'],
    ['joes-garage', 'A whole rock opera full of filth, with a sad and lovely solo near the end.', "Joe's Garage"]] },
  { id: 'live', name: 'A great live band', say: 'I want to hear people play like that on a stage.', trip: [
    ['roxy', 'Very hard music, played by people who are clearly enjoying it.', "Echidna's Arf (Of You)"],
    ['stage-2', 'The heart of the same band, nine months later in Helsinki. Some of it is even faster.', 'Inca Roads'],
    ['best-band', 'Twelve people in 1988 who could play almost anything, and did.', 'Bolero']] },
  { id: 'jazz', name: 'Jazz', say: 'I come from jazz.', trip: [
    ['wazoo', 'A big band with brass and woodwinds, and tunes that stay with you.', 'The Grand Wazoo'],
    ['hot-rats', 'Jazz-rock with violin and stacked-up horns.', 'The Gumbo Variations'],
    ['waka', 'Two long pieces full of horns, with two short songs between.']] },
  { id: 'sixties', name: 'The sixties', say: 'I want to know how it began.', trip: [
    ['freak-out', 'The first record. One half songs, one half chaos.'],
    ['money', 'His answer to Sgt. Pepper, and to the hippies.'],
    ['absolutely-free', 'Songs that run into each other like a small, crazy musical.', "Brown Shoes Don't Make It"]] },
  { id: 'oldies', name: 'Doo-wop and oldies', say: 'I like old love songs.', trip: [
    ['ruben', 'A whole record of slow-dance songs in the style of the fifties.'],
    ['tinsel', 'Sweet harmonies on Fine Girl, and old songs in new clothes.'],
    ['them-or-us', 'It begins with a real doo-wop song, The Closer You Are.', 'The Closer You Are']] },
  { id: 'orchestra', name: 'Orchestra music', say: 'I am more of a concert hall person.', trip: [
    ['yellow-shark', 'A German orchestra plays his music with total care.'],
    ['orchestral', 'An orchestra with drums and an electric guitar. The friendly one.'],
    ['stranger', 'Three pieces with Pierre Boulez in Paris, four with a computer.']] },
  { id: 'machines', name: 'Computer music', say: 'I like machines.', trip: [
    ['jazz-hell', 'Seven computer pieces, meant to be too fast for hands. It won him a Grammy.'],
    ['stranger', 'Players in Paris and a music computer take turns.', 'The Girl In The Magnesium Dress'],
    ['civilization', 'Two hours of it, dark and patient. The big one.']] },
  { id: 'satire', name: 'Satire', say: 'I want him to be angry about something.', trip: [
    ['you-are', 'Beauty, night clubs, TV preachers and the draft, in twenty short songs.', 'Heavenly Bank Account'],
    ['broadway', 'An election year, set to show tunes and country music.', "When The Lie's So Big"],
    ['money', 'Nobody gets away: hippies, police, parents.']] },
  { id: 'stories', name: 'Stories', say: 'Tell me a story.', trip: [
    ['joes-garage', 'A boy, a guitar, and a government that wants to ban music.', "Joe's Garage"],
    ['just-another', 'A mountain goes on vacation with his wife, a tree. It takes 25 minutes.'],
    ['studio-tan', 'A small pig invents the calendar and regrets it.', 'The Adventures Of Greggery Peccary']] },
  { id: 'clean', name: 'Nothing rude', say: 'There are children in the room.', trip: [
    ['wazoo', 'Horns, warm tunes, and one of his gentlest pieces, Blessed Relief.'],
    ['jazz-hell', 'Nobody sings a word, whatever the titles say.', 'Night School'],
    ['orchestral', 'An orchestra with drums and a guitar. You could play it to your aunt.', 'Duke Of Prunes']] },
  { id: 'strange', name: 'Strange sounds', say: 'I want something I have never heard before.', trip: [
    ['uncle-meat', 'Music for a monster movie, full of small odd sounds.', 'Nine Types Of Industrial Pollution'],
    ['lumpy-gravy', 'An orchestra, a pair of scissors, and people inside a piano.'],
    ['weasels', 'Wild concerts, and two minutes of solid noise to end with.', 'Weasels Ripped My Flesh']] }
];
export const TASTE = Object.freeze(Object.fromEntries(TASTES.map((t) => [t.id, t])));
