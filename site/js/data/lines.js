// The eight main lines. One stop per line and record.
// s(on, songs, text, proof, more): songs = exact track titles on that record (empty when it is about the cover, sleeve or film)
// sure: 'plain' you can see or hear it yourself · 'notes' listeners have written down the exact place · 'fans' a reading by fans
// proof: where tools/proof.mjs looks it up (see that file)
export const s = (on, songs, text, proof, more = {}) => ({ on, songs, text, proof, sure: 'plain', ...more });

export const LINES = [
  {
    id: 'dogs', name: 'Dogs and poodles', short: 'Dogs',
    ask: 'Why are there so many dogs?',
    intro: 'Dogs turn up from the second record to his last concerts: as pets, as monsters, as a philosopher and once as a sweetheart. Above all there is the poodle. And the best-known words about conceptual continuity are spoken by a dog.',
    proof: ['w|Dogs|dogs as conceptual continuity', 'b|Apostrophe__|conceptual continuity', 'n|One_Size_Fits_All|piece of a dog', 'n|One_Size_Fits_All|Syracuse University'],
    close: 'So: a collar in 1967, a talking dog in 1974, a dog on three covers in 1984, an orchestra playing Dog Breath in 1992. That was no accident. In 1975 he told students his plan: a bit of dog in every record.',
    stops: [
      s('absolutely-free', [], 'On the cover, between other small joke ads, somebody sells a dog collar called the Fydo. The dog who belongs in it will not speak up for another seven years.', ['w|Dogs|Buy a Fydo']),
      s('ruben', [], 'On the cover the band members are cartoon people with dogs’ noses. The artist, Cal Schenkel, was thinking of the dog-faced people in Carl Barks’s Donald Duck comics.', ['w|Dogs|Carl Barks']),
      s('uncle-meat', ['Dog Breath, In The Year Of The Plague', 'The Dog Breath Variations'], 'A song about driving an old Chevy to a dance hall in El Monte is called Dog Breath. A second track plays its tune again without words. He will come back to this tune for the rest of his life.', ['t|El Monte', 'w|Dogs|bad breath']),
      s('weasels', ['Dwarf Nebula Processional March & Dwarf Nebula'], 'Somewhere in this tiny march the Dog Breath tune walks by, and is gone again.', ['t|Dog Breath Variations'], { sure: 'notes' }),
      s('motels', ['The Girl Wants To Fix Him Some Broth'], 'A little modern opera about soup. A girl offers a man some hot broth, and the narrator lets slip what is swimming in it: small dogs.', ['t|dogs', 't|Narrator']),
      s('just-another', ['Call Any Vegetable', 'Dog Breath'], 'The vegetable song stops for some local advice: where in Burbank to have your poodle clipped. Dog Breath is played too, and on the cover the dogs’ noses are back.', ['t|poodle', 'w|Dogs|Just Another Band From L\\.A\\.']),
      s('over-nite', ['Dirty Love'], 'A song by someone who wants no romance whatsoever ends with the choir going on and on about a poodle. From here the poodle is a running joke.', ['t|poodle']),
      s('apostrophe', ['Stink-Foot', 'Nanook Rubs It'], 'The middle of this whole map. A man with smelly feet tells Fido to fetch the slippers. The dog talks back, and explains what his conceptual continuity is about: a biscuit, and an apostrophe.', ['t|conceptual continuity', 't|Fido']),
      s('roxy', ['Cheepnis', 'Penguin In Bondage'], 'Cheepnis is a monster movie squeezed into a song. The monster is a poodle called Frunobulax, as big as an airship, with glitter on its collar. The National Guard is sent for. People try shouting “Fido”.', ['t|Frunobulax', 't|rhinestone', 't|National Guard']),
      s('one-size', ['Evelyn, A Modified Dog'], 'One minute, one dog. Evelyn stands by the piano in a dark room, thinks very hard about an odd little breeze, and gives her opinion in one word.', ['t|Evelyn, a (modified )?dog', 't|Arf']),
      s('stranger', [], 'On the cover sits Patricia, a painted dog in sunglasses, looking bored. She will be on the next two records as well, all in the same year.', ['w|Dogs|Patricia', 'w|Dogs|Perfect Stranger']),
      s('them-or-us', ['In France'], 'Patricia is on the cover again. Inside, Johnny “Guitar” Watson, a hero of his school days, complains about France, and even the poodles get a line.', ['w|Dogs|Them Or Us', 'p|Frank_Zappa|early influences were Johnny', 't|poodles', 't|Watson']),
      s('francesco', [], 'Patricia’s third cover. What a dog in sunglasses has to do with an Italian composer of the 1700s is not explained.', ['w|Dogs|Francesco Zappa']),
      s('stage-1', ['Babbette'], 'A slow, aching love song from 1974 in old doo-wop style, until you notice who it is for. The dog whistle gives it away.', ['t|whistle']),
      s('stage-2', ['Stinkfoot', 'Cheepnis', 'The Dog Breath Variations'], 'Three dogs in one evening: Fido, who only barks this time, the monster poodle (called Frenchie that night), and the old Dog Breath tune without its words.', ['t|Fido', 't|very large poodle']),
      s('stage-6', ['The Poodle Lecture'], 'A speech he gave on stage: how God made three mistakes, the third being the poodle, and how the poodle got its haircut, with clippers, scissors and a pair of tweezers.', ['t|poodle', 't|clippers', 't|tweezers']),
      s('ahead', [], 'Dogs’ noses again, for the last time. The cover is new, the concert on the record is from 1968.', ['w|Dogs|Ahead Of Their Time', 'a|Schenkel', 'a|1968']),
      s('yellow-shark', ['Dog Breath Variations', 'Food Gathering In Post-Industrial America, 1992'], 'The song about the old Chevy has become chamber music, played by an orchestra in Frankfurt. And in a grim story about the future, hungry people eat poodles.', ['t|Frankfurt', 't|poodle'])
    ]
  },
  {
    id: 'sofas', name: 'Sofas and vacuum cleaners', short: 'Sofas',
    ask: 'What is it with the sofa?',
    intro: 'He was fond of plain household things that behave strangely. Two of them have a whole life of their own: a maroon sofa that floats in space before the world begins, and a vacuum cleaner that dances.',
    proof: ['w|Sofas|usually maroon', 'w|Vacuum_Cleaner|Gypsy Mutant Vacuum Cleaner'],
    close: 'It starts with a photo of a man and his vacuum cleaner and ends as a creation story: in the beginning there was a sofa. That is how it works here. Small jokes are kept until they are big enough to be myths.',
    stops: [
      s('hot-rats', [], 'Look inside the cover: Captain Beefheart is posing with a vacuum cleaner. He really had sold them once.', ['w|Vacuum_Cleaner|salesman']),
      s('chunga', ["Chunga's Revenge"], 'The title piece is music for a vacuum cleaner to dance to, says his own note. Cal Schenkel painted it for the inside of the cover: a studio machine that has turned into a mutant and gone traveling.', ['w|Vacuum_Cleaner|painting by Cal Schenkel', 'n|Chunga_27s_Revenge|vacuum cleaner dancing', 'n|Chunga_27s_Revenge|mutant industrial vacuum']),
      s('motels', [], 'In the film the dancing vacuum cleaner is a real role, with an actor inside: Dick Barber from the road crew.', ['w|Vacuum_Cleaner|Dick Barber']),
      s('just-another', ['Billy The Mountain'], 'Billy The Mountain is a long story about a mountain and his wife, who is a tree. There was going to be a film of it too, and it was to open with a maroon sofa hanging in the air.', ['w|Sofas|never-produced film', 't|tree']),
      s('wazoo', [], 'The tale on the sleeve has a mad scientist in it, Uncle Meat. In his secret laboratory stands a maroon sofa.', ['w|Sofas|secret laboratory']),
      s('one-size', ['Sofa No. 1', 'Sofa No. 2'], 'The sofa gets its hymn, once without words and once with words in English and German, and it gets the cover too. On the back, among the star signs, shines the vacuum cleaner.', ['w|Sofas|cover of One Size', 'w|Vacuum_Cleaner|star sign']),
      s('sleep-dirt', ['Time Is Money'], 'A tune from the space musical. On the 1991 CD it has its words: the greedy queen, Drakma, sings about the couch she owns in the sky. It is the maroon one.', ['w|Sofas|Drakma', 'a|vocals .1991 CD.']),
      s('new-york', ['Sofa', "Honey, Don't You Want A Man Like Me?"], 'With New York horns the sofa hymn sounds like a state ceremony. In another song on the record an evening goes wrong, and she ends up crying on the sofa.', ['t|sofa']),
      s('joes-garage', ['A Token Of My Extreme', 'Stick It Out', 'Sy Borg'], 'A guru tells Joe that he is secretly in love with household machines. Joe learns German, which they speak, and goes home with Sy Borg: part vacuum cleaner, part chrome piggy bank.', ['w|Vacuum_Cleaner|piggy bank', 't|appliance', 't|German']),
      s('them-or-us', ['Ya Hozna', 'Planet Of My Dreams'], 'Ya Hozna is sung backwards. Turn the tape around and one of the voices is singing the sofa hymn from 1975.', ['t|Sofa'], { sure: 'notes' }),
      s('stage-1', ['Once Upon A Time', 'Sofa #1', 'Sofa #2'], 'The full story, told on stage in 1971. In the beginning there is nothing but one huge maroon sofa. Then the Lord looks at it and decides, in German, that it needs some floor underneath.', ['t|maroon', 'w|Sofas|flooring']),
      s('stage-2', ['Tush Tush Tush (A Token Of My Extreme)'], 'The tune that opens this show in 1974 will come back five years later as the sales talk of Joe’s guru, the one with the household machines.', ['t|Token Of My Extreme']),
      s('best-band', ['Sofa #1'], 'In 1988 the hymn is still in the show, now with five horns.', ['t|Sofa', 'a|1988']),
      s('playground', ['Divan', "If You're Not A Professional Actor"], 'A tape from the 1971 tour. Divan is one more word for sofa, and it was the name of the whole story on stage. Among the chat, the vacuum cleaner’s film career comes up.', ['w|Sofas|Divan', 't|vacuum cleaner'])
    ]
  },
  {
    id: 'monsters', name: 'Monsters and cheap movies', short: 'Monsters',
    ask: 'Why so many monsters?',
    intro: 'He loved horror and space movies made for no money, where you can see the string and the zipper. He borrowed their titles, their creatures and their plots, and planned a few of his own.',
    proof: ['w|Monster_Movies|fondness for monster movies', 'w|Monster_Movies|cheap special effects'],
    close: 'A good test for this line: if a title has “the return of”, a castle, a spider or a mad scientist in it, he is at the movies again.',
    stops: [
      s('freak-out', ['The Return Of The Son Of Monster Magnet'], 'The title is built like the third movie of a cheap series: first the monster, then its son, then the son comes back. He used the trick again and again.', ['t|Monster Magnet']),
      s('uncle-meat', ['Uncle Meat: Main Title Theme', 'Uncle Meat Film Excerpt Part I'], 'The whole record was meant for the band’s own monster movie, with a mad scientist called Uncle Meat. The film was not finished until the 1980s. The CD lets you hear long pieces of it.', ['p|Uncle_Meat|direct-to-video in 1987', 't|monster']),
      s('weasels', ['Weasels Ripped My Flesh'], 'The title comes from the cover story of a men’s adventure magazine of the 1950s. The painter was asked if he could make something even worse.', ['p|Weasels_Ripped_My_Flesh|Man.s Life', 'p|Weasels_Ripped_My_Flesh|worse']),
      s('chunga', ['Transylvania Boogie', 'Would You Go All The Way?'], 'The opening guitar piece is named after Dracula’s home. Another song remembers taking a girl to a monster movie.', ['t|monster']),
      s('over-nite', ['Zomby Woof'], 'For once the monster itself is singing, pointed fang and all, and it is very pleased with the effect it has on the neighborhood.', ['t|zomby woof', 't|fang']),
      s('roxy', ['Cheepnis'], 'Before the song he explains his taste: the cheaper the movie, the better. He is still happy about one creature that looked like an ice-cream cone upside down, with teeth.', ['t|cheap', 't|ice.?cream', 'w|Monster_Movies|It Conquered The World']),
      s('bongo-fury', ['Debra Kadabra'], 'Captain Beefheart growls his way through memories of a Mexican horror movie, The Brainiac: the rubber mask, and the tongue that comes out of it.', ['t|Brainiac', 't|Mexican rubber', 't|tongue']),
      s('zoot', ['The Torture Never Stops'], 'Ten slow minutes in a dungeon, with flies, rats and an evil prince eating his dinner. Remember this prince. He will find other work.', ['t|dungeon', 't|evil prince']),
      s('sleep-dirt', ['Flambay', 'Spider Of Destiny', 'Time Is Money'], 'Three tunes from Hunchentoot, his musical about a giant spider. It never reached a stage, so the music moved in here.', ['p|Sleep_Dirt|Hunchentoot', 't|spider']),
      s('utopia', ['The Radio Is Broken'], 'A list of everything he loved in bad space movies: rubber suits, giant knobs, tiny dresses, and a handful of actors who seem to be in all of them.', ['t|John Agar', 't|Sonny Tufts', 't|rubber', 't|giant knobs']),
      s('thing-fish', ['Prologue', "The 'Torchum' Never Stops", 'That Evil Prince'], 'The prince from the dungeon has found work. He runs a top-secret laboratory for the government, and reviews plays on the side. The dungeon song comes with him.', ['t|TOP SECRET LAB', 't|theater critic']),
      s('stage-1', ['Zomby Woof', 'The Torture Never Stops'], 'Two old monsters live on stage: the one with the teeth, and the dungeon, now stretched to nearly sixteen minutes.', ['t|zomby woof', 't|dungeon']),
      s('stage-2', ['Cheepnis'], 'The giant poodle in Helsinki, with the strings, the zippers and the cardboard rocks that give cheap movies away.', ['t|monster']),
      s('stage-4', ['The Torture Never Stops Original Version', 'The Evil Prince'], 'The first version of the dungeon song, from May 1975, growled by Captain Beefheart over a blues riff. The Evil Prince, played in 1984, is a big number for the villain alone.', ['t|1975', 't|Beefheart|Van Vliet', 't|1984']),
      s('best-band', ['Zomby Woof', 'The Torture Never Stops Part One'], 'With a full horn section the monsters sound like a real film orchestra. The dungeon gets a break in the middle for the theme of an old cowboy series.', ['a|Theme From "Bonanza"']),
      s('ahead', ['Transylvania Boogie'], 'The Dracula piece, played in London in 1968, before it was on any record.', ['t|Transylvania', 'a|1968'])
    ]
  },
  {
    id: 'control', name: 'The brain police', short: 'Brain police',
    ask: 'Who is doing your thinking for you?',
    intro: 'His serious subject, under the jokes: people who want to decide what you think, buy, say and hear. Sometimes it is the police, sometimes a TV set, sometimes a committee, and quite often it is you.',
    proof: ['p|Frank_Zappa|September 19, 1985, Zappa testified'],
    close: 'In 1966 he asked who the brain police are. In 1985 he spoke at a Senate hearing and could name names. He put their voices on a record.',
    stops: [
      s('freak-out', ['Who Are The Brain Police?', 'Trouble Every Day'], 'The question, asked over a slow, melting beat: who are the brain police? And a blues about sitting in front of the television while a city burns.', ['t|brain police']),
      s('absolutely-free', ['Plastic People', "Brown Shoes Don't Make It"], 'The first song has a sick president, and a CIA man in Laurel Canyon. The big song on side two goes home with a respectable official and looks inside his head.', ['t|president', 't|CIA', 't|City Hall']),
      s('money', ['Concentration Moon', 'Mom & Dad'], 'Camps for people with long hair, police who shoot in the park, and parents who have another drink and would rather not know.', ['t|camp', 't|drink', 't|shot|kill|dead']),
      s('motels', ['Strictly Genteel (The Finale)'], 'The film ends with a big hymn that asks for mercy for everyone in sight: the English and their food, the policemen, the drunks, and the film itself.', ['t|people in England', 't|fate of this movie']),
      s('just-another', ['Billy The Mountain'], 'The mountain gets a letter from the army, and his wife will not let him go. So the state sends its best man after him, Studebaker Hoch.', ['t|draft|induction', 't|Studebaker Hoch']),
      s('over-nite', ["I'm The Slime"], 'The television itself sings this one. It is oozing out of the set, it works for the government and for big business, and it means to keep you obedient.', ['t|government', 't|tool']),
      s('roxy', ['Son Of Orange County', 'More Trouble Every Day'], 'Two old songs, slowed down in the year of Watergate. One now aims at a man from Orange County who says he is no crook. The other is still about the news.', ['t|not a crook']),
      s('new-york', ["I'm The Slime"], 'The television slime again, but this time the voice is Don Pardo’s, who really was the voice of American television.', ['t|Pardo']),
      s('joes-garage', ['The Central Scrutinizer'], 'The storyteller is a government loudspeaker. It is already enforcing laws that do not exist yet.', ['t|enforce', 't|laws']),
      s('tinsel', ["Brown Shoes Don't Make It"], 'The respectable official of 1967 is back on stage in 1979 and has not improved.', ['t|City Hall', 't|1979|1980']),
      s('thing-fish', ['Prologue', 'Galoot Up-Date'], 'In a secret government laboratory a potion is mixed to get rid of people somebody does not like. It is tried out on prisoners first, in the mashed potatoes. It does not work as planned.', ['t|warden', 't|potium', 't|mash potatoes']),
      s('prevention', ['Porn Wars'], 'Now the brain police have names. Twelve minutes, cut together from the Senate hearing about warning labels: the senators are sped up, slowed down and made to sing.', ['t|Hollings', 't|Gore', 't|Hawkins', 't|September 19, 1985']),
      s('humor', ['Trouble Every Day'], 'The song about watching a riot on television, from his first record, on the tour of 1984. He does not have to change much.', ['t|1984']),
      s('guitar', ['When No One Was No One'], 'Somebody in the audience shouts his old question about the brain police. He leaves it on the record.', ['t|brain police'], { sure: 'notes' }),
      s('stage-1', ["I'm The Slime", 'Plastic People'], 'Plastic People here is from 1969, sung to the tune of Louie Louie, which is where it had started. The television slime oozes along too.', ['t|1969', 't|Louie', 't|slime']),
      s('broadway', ['Jezebel Boy', 'Any Kind Of Pain', 'Promiscuous'], 'He keeps the voice of Senator Hollings in a sampler and drops it into new songs. Promiscuous is a rap about the government’s chief doctor.', ['t|Hollings', 't|Surgeon General|Koop']),
      s('best-band', ['Ring Of Fire', 'Who Needs The Peace Corps?'], 'A senator’s voice from the hearing pops up in the middle of an old country hit.', ['t|Hawkins']),
      s('jazz-noise', ['King Kong', 'Fire And Chains'], 'Washington, February 1988. The senators’ voices fly through a guitar solo, in their own town.', ['t|Washington', 't|Hawkins|Hollings']),
      s('stage-5', ['Trouble Every Day'], 'Trouble Every Day again, live in the Bronx in February 1969, by the old band.', ['t|Trouble Every Day', 't|February 28, 1969']),
      s('playground', ['Concentration Moon, Part One', 'Mom & Dad'], 'The camp and the shooting again, sung in New York in June 1971 by the new singers. The songs had not grown any older.', ['t|1971']),
      s('yellow-shark', ['Welcome To The United States'], 'The words are not his. A man reads out the questions on the form that visitors to America had to fill in. Will you be committing any crimes? Were you, by any chance, a Nazi?', ['t|Nazi', 't|crim']),
      s('lost-episodes', ['Cops & Buns'], 'A real visit: New York policemen come up to the studio in the night because of the noise. The tape is running.', ['t|police|officer|cop', 't|noise|complain'])
    ]
  }
];
