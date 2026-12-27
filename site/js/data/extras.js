import { s } from './lines.js';

// The smaller ideas. The map shows one of them at a time, on the special-service track.
export const EXTRAS = [
  {
    id: 'suzy', name: 'Suzy Creamcheese', short: 'Suzy',
    ask: 'Who is Suzy Creamcheese?',
    intro: 'A girl who did not exist. He made her up during a few weeks at a club in Hawaii and put a letter from her on his first record. Real young women took turns playing her.',
    proof: ['n|Freak_Out|figment of my imagination', 'n|Freak_Out|Hawaii'],
    close: 'Four records, then she is gone. What had got into her was never found out.',
    stops: [
      s('freak-out', ['The Return Of The Son Of Monster Magnet'], 'On the back of the sleeve is her letter from Salt Lake City. Her school wanted this band for a dance, until a friend warned her that you never know how many will turn up. On the last track the voice of her conscience drops in.', ['n|Freak_Out|Salt Lake City', 'n|Freak_Out|my best pal warned me', 't|conscience']),
      s('absolutely-free', ['Son Of Suzy Creamcheese'], 'A minute and a half about what has become of her. She has run off, and his stash went with her.', ['t|Suzy Creamcheese', 't|stash']),
      s('money', ['Absolutely Free'], 'By now she is tired of it. She lets him know that she does no more publicity work.', ['t|publicity']),
      s('uncle-meat', ['The Voice Of Cheese', 'Our Bizarre Relationship'], 'She presents herself to the teenagers of America. Later on she remembers what it was like to keep house for him.', ['t|name is Suzy', 't|bizarre relationship'])
    ]
  },
  {
    id: 'mudshark', name: 'The mud shark', short: 'Mud shark',
    ask: 'What is it with the mud shark?',
    intro: 'There was a hotel by the water in Seattle where guests could fish out of the window. Other bands told wild stories about what had been done there with the catch. He made a dance out of the gossip, and a legend out of the dance.',
    proof: ['n|Playground_Psychotics|Edgewater Inn', 'n|Fillmore_East_June_1971|fish from your window', "n|Fillmore_East_June_1971|O.Hare Airport"],
    close: 'Seven records, one fish. It is the best example of how a story told at an airport becomes a fixed star.',
    stops: [
      s('fillmore', ['The Mud Shark'], 'The fish becomes the secret word of the evening. It gets a little tune of its own, and a dancing lesson.', ['t|secret word', 't|Dancing Lesson']),
      s('apostrophe', ['Nanook Rubs It'], 'In the snow story a brand-new movement is shown, and presented as the successor to the mud shark.', ['t|Mud Shark']),
      s('roxy', ["Be-Bop Tango (Of The Old Jazzmen's Church)"], 'Another evening, another dance for the audience to learn. Again the mud shark is named as its great forerunner.', ['t|Mud Shark']),
      s('stage-1', ["Don't Eat The Yellow Snow"], 'The snow story live, and the mud shark in its usual place.', ['t|Mud Shark']),
      s('stage-3', ['Drowning Witch'], 'Could anybody bring the drowned witch back? Perhaps a submarine, goes the song, just like a mud shark.', ['t|MUD SHARK', 't|submarine']),
      s('best-band', ['Find Her Finer'], 'In 1976 the girl in this song is wrapped like a mummy. In 1988, for one chorus, the mummy makes room for the fish.', ['t|Mud Shark', 'b|Zoot_Allures|like a mummy']),
      s('playground', ['The Mudshark Interview'], 'The investigation. With a tape machine running he asks the man from the hotel whether the stories are true. The man knows of sharks in bathtubs. Of the wild part he has never heard, and he has his doubts: a mud shark has very sandy skin.', ['t|mud shark', 't|bath tub', 't|so sandy', 't|never heard of anyone'])
    ]
  },
  {
    id: 'tweezers', name: 'Zircon tweezers', short: 'Tweezers',
    ask: 'Why zircon, of all things?',
    intro: 'The piano player in his school band wanted a big ring like Fats Domino, and found one he could afford in an ad in a comic book: a zircon. From then on the word meant everything cheap that wants to look rich. The tweezers joined it later.',
    proof: ['w|Tweezers|Fats Domino', 'w|Tweezers|comic book'],
    close: 'A fake diamond on a tool for plucking hairs. It is hard to think of a smaller thing to build a legend on, which was probably the point.',
    stops: [
      s('freak-out', [], 'The list of musicians on the first record already says it: the lead singer also plays bobby pin and tweezers.', ['w|Tweezers|bobby pin']),
      s('over-nite', ['Dinah-Moe Humm', 'Montana'], 'In a very rude song they are offered as a toy. One song later a cowboy rides out with a heavy pair to bring in his harvest: dental floss.', ['t|zircon.encrusted tweezers', 't|Dental Floss']),
      s('one-size', [], 'The back cover is a chart of the night sky with made-up stars. The North Star has become the Nose Star, and its name is Zircon.', ['w|ZIRCON|North Star', 'n|One_Size_Fits_All|The Nose Star']),
      s('stage-4', ['Montana'], 'The floss cowboy again, live this time.', ['t|tweezers']),
      s('stage-6', ['The Poodle Lecture'], 'In his speech about the invention of the poodle, a pair is the third tool on the shopping list.', ['t|zircon-encrusted tweezers'])
    ]
  },
  {
    id: 'whipping', name: 'Whipping Post', short: 'Whipping Post',
    ask: 'Can you play Whipping Post?',
    intro: 'Helsinki, 1974. A man in the audience shouts the name of a song by the Allman Brothers. Nobody in the band can play it. You would think that was the end of the matter.',
    proof: ['n|Them_Or_Us|Helsinki'],
    close: 'The man in Helsinki got his song. It only took ten years.',
    stops: [
      s('stage-2', ['Montana (Whipping Floss)'], 'The moment itself. He asks the man to hum a bit of it and gives up. Then he sings Montana, moves it to Helsinki, and works a whipping post into line after line.', ['t|Whipping Post', 't|few bars']),
      s('them-or-us', ['Whipping Post'], 'Ten years after the shout the song closes the record. The new singer, Bobby Martin, knew it from his years in bar bands and had one night to teach it to the others.', ['t|Bobby Martin', 'n|Them_Or_Us|how to sing that song']),
      s('humor', ["Whippin' Post"], 'It is the last number of this live record too.', ['a|Whippin'])
    ]
  },
  {
    id: 'poncho', name: 'The poncho question', short: 'Poncho',
    ask: 'How real is your poncho?',
    intro: 'A poncho can come from Mexico, or it can come from a department store. He asked the same about people: is that real, or did you buy it?',
    close: 'Once you know the question, you will start asking it yourself. Most ponchos do not pass.',
    stops: [
      s('over-nite', ['Camarillo Brillo'], 'A wild woman with wild hair takes hers off. He is interested, but he would still like to know where it was bought.', ['t|real poncho']),
      s('apostrophe', ['Cosmik Debris'], 'The guru has one too, and gets the same question.', ['t|Sears poncho']),
      s('stage-3', ['Cosmik Debris'], 'Tonight the band is in Seattle, so the question changes: is it perhaps a Seattle poncho? The city was mud-shark country already.', ['t|Seattle poncho']),
      s('stage-6', ['Camarillo Brillo'], 'The wild woman once more, live.', ['t|poncho'])
    ]
  },
  {
    id: 'muffins', name: 'The muffin kitchen', short: 'Muffins',
    ask: 'What goes on in the muffin kitchen?',
    intro: 'The Utility Muffin Research Kitchen is a laboratory in which muffins are taken extremely seriously. Later he built a studio at his house and gave it that name. On many records it only says UMRK.',
    proof: ['w|Utility_Muffin_Research_Kitchen|studio'],
    close: 'First it was a joke in a song. Then it was the place where the songs were made.',
    stops: [
      s('absolutely-free', ['Soft-Sell Conclusion'], 'An early sign. When you call your vegetables on the phone, you are told, you might mention your feelings about muffins.', ['t|muffin']),
      s('bongo-fury', ['Muffin Man'], 'The man himself sits at his table, with a chrome spoon and very strong opinions about cupcakes. Then comes one of the great guitar riffs.', ['t|Utility Muffin Research Kitchen', 't|chrome spoon', 't|cupcakes']),
      s('lather', ['A Little Green Rosetta'], 'Joe’s last song as it stood in the box of 1977, two years before Joe: George Duke at the keyboard, a sweet little tune about the green decoration on a muffin. Then a door slams.', ['t|green rosetta', 't|door closes violently', 'p|L%C3%A4ther|1977']),
      s('joes-garage', ['A Little Green Rosetta'], 'The end of Joe’s story. He has given up music and found honest work: day shift in the muffin kitchen, putting on the green icing.', ['t|day shift', 't|Utility Muffin Research Kitchen']),
      s('stage-6', ['Muffin Man'], 'The song without the speech: only the part everybody can sing along to, and the guitar.', ['t|muffin'])
    ]
  },
  {
    id: 'vegetables', name: 'Vegetables', short: 'Vegetables',
    ask: 'Why should I call a vegetable?',
    intro: 'Other people sing about girls. He sang about vegetables, and he was in favor of calling them up: there was always a chance that one of them would answer. On the cover of We’re Only In It For The Money they even spell out the name of the band.',
    proof: ['w|Vegetables|recurring theme', 'w|Vegetables|spell out'],
    close: 'Greens are good for you, prunes do not count, and if you call a vegetable, it may well pick up.',
    stops: [
      s('absolutely-free', ['Call Any Vegetable', 'The Duke Of Prunes', 'Plastic People'], 'The first side is mostly the produce aisle: a love song made of prunes, a hymn to calling up vegetables, and a ruling that prunes do not count.', ['t|prune is', 't|Call any vegetable']),
      s('uncle-meat', ['Mr. Green Genes'], 'Eat your greens, says the song kindly. By the end it would like you to eat the box and the truck as well.', ['t|Eat your greens', 't|truck']),
      s('just-another', ['Call Any Vegetable'], 'The vegetable song again, now sung by two former pop stars at the top of their voices.', ['a|Volman', 'a|Kaylan']),
      s('orchestral', ['Duke Of Prunes'], 'The prune song without prunes: only the tune is left, and it turns out to be beautiful.', ['a|Duke Of Prunes']),
      s('best-band', ['Mr. Green Genes'], 'The kindly song about greens on the tour of 1988, with a horn section.', ['a|Mr. Green Genes', 'a|1988'])
    ]
  },
  {
    id: 'forest', name: 'The Short Forest', short: 'Short Forest',
    ask: 'What lives in the Short Forest?',
    intro: 'Toads mostly. Also newts, and at least one frog with luggage. Nobody has ever found the Short Forest on a map, but the expressway has an exit for it, and it has a road of its own.',
    proof: ['w|Short_Forest|never really explained', 'w|Short_Forest|Short Forest Exit', 'w|Short_Forest|Short Forest Road'],
    close: 'If you want to visit: leave the expressway where the angry people are, and listen for the toads.',
    stops: [
      s('weasels', ['Toads Of The Short Forest'], 'Here it gets its name. A tender little tune, then the band plays in several different meters at the same time while he tells the audience who is doing what.', ['a|7/8', 'a|Toads Of The Short Forest']),
      s('motels', ['Dew On The Newts We Got', 'The Lad Searches The Night For His Newts'], 'A choir sings about newts and the rent they cost. A lad is looking for his in the dark.', ['t|newt money', 't|his newts']),
      s('waka', ['It Just Might Be A One-Shot Deal'], 'A frog comes in with a satchel full of sand and empties it on your carpet. If a forest starts to grow there, do not worry too soon.', ['t|froggy', 't|satchel', 't|forest']),
      s('over-nite', ['Camarillo Brillo'], 'The woman with the wild hair turns out to be their queen. The newts of a whole state obey her too.', ['t|Toads of the Short Forest', 't|newt']),
      s('studio-tan', ['The Adventures Of Greggery Peccary'], 'Angry people in cars chase a small pig down the expressway. He gets away by the exit to the Short Forest.', ['t|SHORT FOREST EXIT']),
      s('them-or-us', ['Frogs With Dirty Little Lips'], 'More frogs, and a family affair: his son Ahmet had the idea for it when he was seven.', ['t|frogs', 'n|Them_Or_Us|he was seven'])
    ]
  },
  {
    id: 'snow', name: 'The yellow snow', short: 'Yellow snow',
    ask: 'Who found the yellow snow?',
    intro: 'By one account, the bass player. On a winter tour he looked out of the bus window, saw a dog at work and gave the others some advice. A few days later it was a song title.',
    proof: ['n|Apostrophe__27_|yellow snow!'],
    close: 'Don’t Eat The Yellow Snow: good advice, by the way. It is probably the most sensible title he ever gave a song.',
    stops: [
      s('apostrophe', ["Don't Eat The Yellow Snow", 'Nanook Rubs It', "St. Alfonzo's Pancake Breakfast", "Father O'Blivion"], 'A man dreams he is an Eskimo called Nanook who has to save a baby seal. By the fourth song there is a pancake breakfast with a priest and a leprechaun. A radio man in Pittsburgh cut it down to three minutes, and it became his first song in the American charts.', ['t|Nanook', 't|baby seal', 't|leprechaun', 'n|Apostrophe__27_|Pittsburgh', 'p|Apostrophe_(%27)|86|Hot 100']),
      s('bongo-fury', ['Cucamonga'], 'Under a song about the place where he and some friends began lies a bit of the snow music.', ["t|Don't Eat The Yellow Snow"], { sure: 'notes' }),
      s('stage-1', ["Don't Eat The Yellow Snow"], 'The snow story in London, twenty minutes long. Halfway he stops, wants everybody to take part, and ends up with a poetry reading.', ['t|poem', 't|audience participation', 't|Hammersmith|London'])
    ]
  },
  {
    id: 'mountain', name: 'A mountain and a pig', short: 'Mountain, pig',
    ask: 'Can a mountain go on vacation?',
    intro: 'Two long stories told in music. In the first, a mountain goes traveling with his wife, who is a tree. In the second, a small pig in a wide tie invents the calendar. Years apart, and then the two run into each other.',
    proof: ['b|Just_Another_Band_From_LA|wife Ethell', 'b|Studio_Tan|WIDE TIE', 'b|Studio_Tan|THE CALENDAR'],
    close: 'It is the clearest case of all: a hero from one record saves himself by hiding inside a hero from another.',
    stops: [
      s('motels', ['Dental Hygiene Dilemma'], 'Billy’s first short visit: a face on a hotel television, months before his own story was in stores.', ['t|Billy The Mountain']),
      s('just-another', ['Billy The Mountain'], 'Billy the Mountain gets paid for all the postcards he is on and sets off with his wife Ethell, a tree. A superhero called Studebaker Hoch is sent after him.', ['t|postcard', 't|Ethell', 't|Studebaker Hoch']),
      s('wazoo', ['For Calvin (And His Next Two Hitch-Hikers)'], 'A tune from the pig’s story is here already, long before the pig got on a record himself.', ['g|Greggery_Peccary|melody cited in For Calvin'], { sure: 'notes' }),
      s('studio-tan', ['The Adventures Of Greggery Peccary'], 'Greggery Peccary invents the calendar, and some people hate him for it. He hides in a cave. The cave laughs. It is no cave, it is Billy the Mountain with his mouth open.', ['t|calendar', 't|very mouth']),
      s('playground', ['Billy The Mountain'], 'A longer Billy, half an hour, played in New York in June 1971.', ['t|June \\d+, 1971']),
      s('broadway', ["Dickie's Such An Asshole"], 'A small wink: a scrap of Billy’s music in a song about Richard Nixon.', ['t|Billy The Mountain'], { sure: 'notes' }),
      s('lather', ['The Adventures Of Greggery Peccary'], 'The pig’s story in the place he had meant for it: at the very end of a box of four records.', ['a|Greggery Peccary'])
    ]
  },
  {
    id: 'bignote', name: 'The Big Note', short: 'Big Note',
    ask: 'Is everything one note?',
    intro: 'In 1967 he hung two microphones in a grand piano, laid a heavy cloth over it and a sandbag on the pedal, and asked people to put their heads in and talk. It stood there like that for days. One idea from it never left him: the universe is one big note, and everything is part of it.',
    proof: ['w|Big_Note_concept|note', 'n|Civilization_Phaze_III|sustain pedal'],
    close: 'It makes a good picture of his own work. No record is a thing by itself. It is all one note.',
    stops: [
      s('lumpy-gravy', ['Very Distraughtening', 'Just One More Time'], 'The people in the piano explain the world. Everything vibrates, everything is the same note. The trouble is the pigs and the ponies, who do not know it.', ['t|THE BIG NOTE', 't|ponies']),
      s('prevention', ['Porn Wars'], 'The piano people are back, between the voices of American senators. Down in the piano somebody is afraid that everybody is turning into a pig or a pony.', ['t|pigs and ponies', 't|Senator']),
      s('civilization', ['"This Is Phaze III"', '"How The Pigs\' Music Works"', '"This Ain\'t CNN"'], 'A whole opera about them. They live in the piano now. Tapes from 1967 talk with new ones, on which his daughter Moon is one of the lost people.', ['a|Moon:', 'p|Civilization_Phaze_III|1967'])
    ]
  },
  {
    id: 'bobby', name: 'Men called Bobby', short: 'Bobby',
    ask: 'Who is Potato-Head Bobby?',
    intro: 'If there is a Bobby in a song, be careful. Either his head has the shape of a potato, or he believes that he is the best-looking man in town.',
    close: 'All these Bobbys, and not one who comes out well.',
    stops: [
      s('one-size', ["San Ber'dino"], 'Bobby lives in the desert with a woman in a camper. His head reminds people of a potato, and he lands in jail for thirty days. They love each other anyway.', ['t|Bobby', 't|potato', 't|thirty days', 't|love is strong']),
      s('bongo-fury', ['Advance Romance'], 'A few months later Potato-Head Bobby stands in line for food stamps. The woman who has already cleaned out the singer ruins him as well.', ['t|Potato-head Bobby', 't|food stamp']),
      s('new-york', ['The Illinois Enema Bandit'], 'In the middle of a true crime story the singer wants to bring in Potato-Head Bobby, gets his tongue in a knot, and tries again.', ['t|Potato Headed Bobby']),
      s('sheik', ['Bobby Brown Goes Down'], 'A different one: fast car, shiny teeth, and sure that the world is his. It goes badly wrong. The discos of Norway would not stop playing it. Zappa is said to have asked his record company for an anthropologist, to find out why.', ['t|Bobby Brown', 'p|Sheik_Yerbouti|anthropologist', 'n|Sheik_Yerbouti|Somebody in Norway']),
      s('stage-3', ['Bobby Brown Goes Down'], 'Bobby Brown once more, live in Seattle in December 1984.', ['t|Bobby Brown', 't|Seattle', 't|December 17, 1984'])
    ]
  },
  {
    id: 'band', name: 'The band in the songs', short: 'The band',
    ask: 'Are these songs about real people?',
    intro: 'Often enough. If you did something strange on tour with him, there was a good chance that you would soon be singing about it every night.',
    close: 'Some of them even had to stand up and sing their own story. The only protection was to behave, and nobody did.',
    stops: [
      s('motels', ['Dental Hygiene Dilemma'], 'A bass player called Jeff finds himself too heavy for comedy music and thinks of leaving. Before the film was shot, the real Jeff Simmons had already gone.', ['t|Jeff', 't|too heavy', 'p|200_Motels_(soundtrack)|before the film began']),
      s('roxy', ['Dummy Up'], 'On stage Jeff Simmons, back again, tries to lead the singer Napoleon Murphy Brock astray. First with a dance, then with something new to smoke: a diploma.', ['t|high-school diploma', 't|corrupt Napoleon']),
      s('new-york', ["Punky's Whips"], 'In the song, the drummer Terry Bozzio has fallen for a picture of a guitarist called Punky Meadows. And he sings it himself.', ['t|Punky', 't|photo|picture', 't|Terry']),
      s('sheik', ["I'm So Cute"], 'The drummer sings about how adorable he is.', ['t|Terry Ted']),
      s('stage-1', ['Diseases Of The Band'], 'The band is introduced by its illnesses: who has which kind of flu. On guitar, he says, is Sophia Warren. That is Warren Cuccurullo, the man with the glass earrings.', ['t|stomach flu', 't|Sophia Warren', 'n|You_Can_27t_Do_That_On_Stage_Anymore_Vol_1|glass earrings']),
      s('them-or-us', ["Stevie's Spanking"], 'What happened to the young guitarist Steve Vai one evening after a concert. He plays the first solo in it himself.', ['t|Steve Vai.first guitar solo']),
      s('playground', ['Jeff Quits', "Martin Lickert's Story"], 'The real version, from tapes he made at the time: how the bass player walked out, and how a driver got the part in the film.', ['a|Jeff Quits', 'a|Martin Lickert'])
    ]
  },
  {
    id: 'devil', name: 'The Devil', short: 'Devil',
    ask: 'What does the Devil want?',
    intro: 'A soul, as a rule. Sometimes a bass player would do. Two of his favorite pieces of music have the Devil in them, so it is no wonder that he turns up here as well.',
    proof: ['w|The_Devil__CC_|favorite compositions'],
    close: 'He rarely wins. People in these songs are either too simple to be tempted, or already on television.',
    stops: [
      s('motels', ['Dental Hygiene Dilemma'], 'A tiny devil works on the bass player: leave the band, start one of your own, make it big.', ['t|make it big', 't|your own group', 'w|The_Devil__CC_|tiny devil', 't|band|group']),
      s('new-york', ['Titties & Beer'], 'The Devil eats a biker’s girlfriend and offers a deal. The biker says that only two things interest him. The Devil has a guess: Stravinsky? No. Look at the title.', ['t|Devil', 't|soul', 't|two things', 't|Stravinsky']),
      s('baby-snakes', ['Titties & Beer'], 'The biker and the Devil argue on film, at Halloween 1977. The drummer Terry Bozzio is the Devil.', ['w|The_Devil__CC_|Baby Snakes', 't|October \\d+|1977']),
      s('you-are', ['Teen-age Wind'], 'In the middle of a song about runaways somebody shouts lines from 200 Motels, the one about the devil among them.', ['w|The_Devil__CC_|Teen-age Wind', 't|200 MOTELS', 't|ain.t the devil']),
      s('broadway', ['Murder By Numbers'], 'Sting tells the audience what the TV preacher Jimmy Swaggart had announced: that the Devil had composed this song. Sting would like to point out that he did it himself.', ['t|SATAN', 't|Jimmy Swaggart'])
    ]
  },
  {
    id: 'harmonica', name: 'The harmonica order', short: 'Harmonica',
    ask: 'Who keeps calling for the harmonica?',
    intro: 'Somebody is told to blow his harmonica. That is the whole idea. It explains nothing, and it goes on for eighteen years.',
    close: 'A good test for your ears: once you have heard it twice, you will hear it everywhere.',
    stops: [
      s('freak-out', ['Trouble Every Day'], 'A song about riots on the evening news. At the end of all the anger comes the order to the harmonica player.', ['t|harmonica']),
      s('stage-5', ['The Downtown Talent Scout'], 'San Francisco, around the time the first record came out. The same order in another song.', ['t|harmonica, son', 't|June 24-25, 1966']),
      s('weasels', ['Prelude To The Afternoon Of A Sexually Aroused Gas Mask'], 'After more than three minutes of snorting and shrieking it is all that is left to say.', ['t|harmonica']),
      s('stage-3', ['In France'], 'In 1984 the order is back, and by now it is a rather rude one.', ['t|harmonica, son', 't|1984']),
      s('them-or-us', ['In France'], 'This harmonica player is told to smell it. And there is a real harmonica solo, by Bobby Martin.', ['t|smell your harmonica', 't|harmonica solo'])
    ]
  },
  {
    id: 'caravan', name: 'Caravan, please', short: 'Caravan',
    ask: 'Who wants to hear Caravan?',
    intro: 'There is one in every audience: the man who shouts for an old jazz number, and it must have a drum solo.',
    proof: ['w|Caravan|at the request', 'w|Caravan|drum solo'],
    close: 'Somebody did get it: at a concert in November 1972 the band played it on request, drum solo and all. The Allman Brothers fan in Helsinki was luckier still: look under Whipping Post.',
    stops: [
      s('freak-out', ["You're Probably Wondering Why I'm Here"], 'A song that insults its own audience. Somebody shouts for Caravan.', ['t|Caravan']),
      s('absolutely-free', ['America Drinks & Goes Home'], 'A tired bar singer tries to finish his song while glasses break. Caravan, with a drum solo? He promises it, and goes on with what he was doing.', ['t|Caravan'])
    ]
  },
  {
    id: 'secret', name: 'The secret word', short: 'Secret word',
    ask: 'What is tonight’s secret word?',
    intro: 'Before a concert, or in the middle of it, a word was given out. From then on it could turn up at any moment, in any song. The band had to be on its toes, and the audience was in on the joke.',
    proof: ['w|Secret_Word|challenge for the band'],
    close: 'That is conceptual continuity in one evening: a silly word in the first song that means more and more by the last.',
    stops: [
      s('fillmore', ['The Mud Shark'], 'New York, June 1971. The secret word is a fish.', ['t|secret word']),
      s('best-band', ['Heavy Duty Judy', 'Ring Of Fire', 'Cosmik Debris'], 'Germany, April 1988. In the hotel he has met Johnny Cash, who was going to come and sing with them, but then could not. The band had learned his song that afternoon. So the secret word is Ring Of Fire, and it is still burning in the song after.', ['t|RING OF FIRE', 't|Johnny Cash']),
      s('yellow-shark', ['Intro'], 'Frankfurt, September 1992. A grand concert hall, a serious orchestra, and in the audience somebody holds up a sign asking for the secret word. He answers with a toy laser gun, and then asks for a little seriousness.', ['t|secret word', 't|sign in the audience', 'w|Secret_Word|Plastic Laser Gun'])
    ]
  },
  {
    id: 'gas', name: 'Gas stations', short: 'Gas stations',
    ask: 'Why does everyone end up at a gas station?',
    intro: 'In his America it is where you land if you believed what they told you at school.',
    close: 'It is an honest place, all in all. There is usually a phone too, in case you need a philosopher.',
    stops: [
      s('lumpy-gravy', ['At The Gas Station'], 'Motorhead Sherwood, friend and saxophone player, tells of his jobs and his cars. It sounds like nothing at all, and you want to hear more of it.', ['t|gas stations']),
      s('zoot', ["Wind Up Workin' In A Gas Station"], 'The whole career advice in one song: all that education, and then this.', ['t|gas station']),
      s('studio-tan', ['The Adventures Of Greggery Peccary'], 'Greggery Peccary stops at one to phone a philosopher.', ['t|gas station']),
      s('stage-6', ['Wind Up Working In A Gas Station'], 'The career advice again, live.', ['t|gas station'])
    ]
  },
  {
    id: 'desert', name: 'Desert towns', short: 'Desert towns',
    ask: 'Are these real places?',
    intro: 'All of them, yes. He went to high school in a dry, dull town behind Los Angeles, and he never made fun of anything with so much love.',
    proof: ['p|Frank_Zappa|aerospace and farming town'],
    close: 'You could drive this line: Lancaster, Palmdale, Cucamonga, San Bernardino. Take water.',
    stops: [
      s('just-another', ['Billy The Mountain'], 'The mountain in the story stands between Rosamond and Gorman. Both are real, out in the dry country around Lancaster, where he went to school.', ['t|Rosamond']),
      s('over-nite', ['Camarillo Brillo'], 'Camarillo lies up the coast. Brillo is a scouring pad, and here it is a hairstyle.', ['t|Camarillo']),
      s('roxy', ['Village Of The Sun'], 'Sun Village, near Palmdale: turkey farms, and a wind that sandblasts the cars. He used to live out there. It is a homesick song, which is rare with him.', ['t|Palmdale', 't|turkey', 't|used to live']),
      s('one-size', ["San Ber'dino"], 'San Bernardino. The jail in the song is real, and so is its Tank C. He had been in it himself: ten days in 1965, because he had made a rude tape for a customer who turned out to be a policeman.', ['t|San Ber', 't|Tank .C', 'n|One_Size_Fits_All|Tank C', 'p|Frank_Zappa|all but ten days suspended']),
      s('bongo-fury', ['Cucamonga'], 'The place where he and some friends used to practice, near a church. Cucamonga sounds made up. It is not.', ['t|Out in Cucamonga', 't|Holy Roller Church']),
      s('lost-episodes', ['Lost In A Whirlpool', 'Tiger Roach', 'Charva'], 'Tapes from out there. The oldest was made around 1958 at a college in Lancaster, long before there were any Mothers.', ['t|Lancaster', 't|1958', 't|Cucamonga']),
      s('mystery-disc', ['Opening Night At "Studio Z" (Collage)', 'The Village Inn'], 'The party for the studio in Cucamonga, and an evening in a bar in Sun Village.', ['t|Cucamonga', 'a|Sun Village'])
    ]
  },
  {
    id: 'kenny', name: 'Kenny and Ronnie', short: 'Kenny, Ronnie',
    ask: 'Did that really happen?',
    intro: 'Two brothers he knew had a hobby so disgusting that you will not find it described here. He wrote it down as it was, and gave it one of his prettiest tunes.',
    proof: ['n|We_27re_Only_In_It_For_The_Money|Ronnie and Kenny Williams'],
    close: 'The song says it is true. Nearly thirty years later the tapes came out that prove it.',
    stops: [
      s('money', ["Let's Make The Water Turn Black"], 'A happy tune, a whole life story in two minutes: the brothers, their jars, their mother at work in a cafe. On some copies the line about the mother is missing: somebody at the record company had misunderstood what her order pad was.', ['t|Ronnie', 't|Kenny', 't|apron', 'p|We%27re_Only_in_It_for_the_Money|order pad']),
      s('ahead', ["Let's Make The Water Turn Black"], 'The tune without words, in London in 1968.', ['a|Water Turn Black']),
      s('stage-1', ["Let's Make The Water Turn Black / Harry, You're A Beast / The Orange County Lumber Truck"], 'The tune opens a medley of three pieces, February 1969.', ['a|Water Turn Black', 't|1969']),
      s('jazz-noise', ["Let's Make The Water Turn Black"], 'The big band of 1988 plays it like a brass band on a Sunday.', ['a|Water Turn Black']),
      s('lost-episodes', ['Ronnie Sings?', "Kenny's Booger Story", "Ronnie's Booger Story"], 'The brothers in person, recorded in a living room around 1961. So it was true.', ['t|Living Room', 't|1961-62', 't|Kenny Williams'])
    ]
  },
  {
    id: 'fingers', name: 'Magic fingers', short: 'Magic fingers',
    ask: 'What does the bed want a quarter for?',
    intro: 'American motel beds once had a coin box. For a quarter the mattress shook for fifteen minutes, which was supposed to be relaxing. The machine was called Magic Fingers.',
    proof: ['p|Magic_Fingers_Vibrating_Bed|15 minutes'],
    close: 'If you have spent enough nights in motels, everything ends up as a song. Even the furniture.',
    stops: [
      s('motels', ['Magic Fingers'], 'A loud rock song for a night in a motel, with a request for another coin.', ['t|quarter']),
      s('stage-6', ['Magic Fingers'], 'The coin box again, on stage in 1980. Louie Louie is hiding in it.', ['t|quarter', 't|Louie Louie|1980'])
    ]
  },
  {
    id: 'family', name: 'The family', short: 'Family',
    ask: 'Is that his daughter?',
    intro: 'Four children called Moon, Dweezil, Ahmet and Diva grew up over the studio. Now and then one of them came down the stairs and ended up on a record.',
    proof: ['n|Ship_Arriving_Too_Late_To_Save_A_Drowning_Witch|woke up Moon'],
    close: 'For his biggest American hit he woke Moon in the small hours, had her come down to the studio and told her to talk.',
    stops: [
      s('drowning-witch', ['Valley Girl'], 'Moon, fourteen, talks the way the girls at the shopping mall talk. It became his only song in the American top forty.', ['t|Moon Zappa', 'p|Ship_Arriving_Too_Late_to_Save_a_Drowning_Witch|14|fourteen']),
      s('them-or-us', ['Ya Hozna', 'Sharleena', 'Frogs With Dirty Little Lips'], 'A family outing: Moon’s voice runs backwards, Dweezil plays two of the guitar solos, and Ahmet has had an idea about frogs.', ['t|Moon Zappa', 't|Dweezil Zappa', 'n|Them_Or_Us|my son Ahmet']),
      s('stage-3', ['Sharleena'], 'Two days before Christmas 1984 a proud father calls his son on stage, and they trade guitar solos.', ['t|my son Dweezil', 't|December 23, 1984']),
      s('civilization', ['"This Ain\'t CNN"'], 'Moon is one of the voices living inside the piano.', ['t|Moon:']),
      s('lost-episodes', ['Lost In A Whirlpool'], 'The family before the family: around 1958 his little brother Bobby plays rhythm guitar.', ['t|Bobby Zappa']),
      s('trance-fusion', ["Chunga's Revenge", 'Bavarian Sunset'], 'The first and the last piece on this record are duets between father and son, from the spring of 1988.', ['t|Dweezil Zappa'])
    ]
  },
  {
    id: 'beefheart', name: 'Captain Beefheart', short: 'Beefheart',
    ask: 'Who is that growling?',
    intro: 'Don Van Vliet, a friend from school in Lancaster. His father drove a bread truck; Don sat at home with a pile of blues records and shouted for a Pepsi. Later he became Captain Beefheart, one of the strangest singers of them all. The two were friends, and now and then rivals.',
    proof: ['p|Captain_Beefheart|bread truck', 'p|Captain_Beefheart|get him a Pepsi', 'p|Captain_Beefheart|in the form of rivalry'],
    close: 'Two boys, a bread truck and a pile of old blues records. Much of this map starts there.',
    stops: [
      s('hot-rats', ['Willie The Pimp'], 'The only singing on this record. He growls through the first part, then the guitar has the rest to itself.', ['t|Captain Beefheart']),
      s('one-size', ['San Ber\'dino'], 'He is here in secret. The harmonica player on the sleeve is called Bloodshot Rollin’ Red.', ['n|One_Size_Fits_All|Bloodshot Rollin. Red', 'p|One_Size_Fits_All_(Frank_Zappa_album)|Beefheart']),
      s('bongo-fury', ['Debra Kadabra', 'Sam With The Showing Scalp Flat Top', 'Man With The Woman Head'], 'The one tour they made together, in the spring of 1975. He sings, reads his poems and plays the saxophone.', ['t|Van Vliet', 'a|soprano sax']),
      s('zoot', ['Ms. Pinky', 'Find Her Finer'], 'Harmonica again, this time as Donnie Vliet.', ['t|Donnie Vliet']),
      s('stage-4', ['The Torture Never Stops Original Version'], 'The dungeon song as it was first played, in Texas in 1975, with him as the voice of the dungeon.', ['t|Beefheart', 't|1975']),
      s('lost-episodes', ['Lost In A Whirlpool', 'Tiger Roach', 'The Grand Wazoo'], 'From about 1958: an empty classroom, an old tape machine, and Don making up a blues about a man whose girl has flushed him away.', ['t|Van Vliet', 't|1958', 't|flushed me', 'n|The_Lost_Episodes|empty classroom']),
      s('mystery-disc', ['The Birth Of Captain Beefheart', 'Metal Man Has Won His Wings'], 'Late 1964. Captain Beefheart is a character in a film they want to make, about his fight with the Grunt People. The film came to nothing. Don kept the name.', ['t|Captain Beefheart', 't|Late 1964|late 1964', 'n|Mystery_Disc|GRUNT PEOPLE', 'p|Frank_Zappa|adopting the Captain Beefheart name'])
    ]
  },
  {
    id: 'lowriders', name: 'Old Chevys to El Monte', short: 'Old Chevys',
    ask: 'Why are they driving to El Monte?',
    intro: 'El Monte Legion Stadium was an old school gym outside Los Angeles, used for boxing and concerts. In the late 1950s white, black and Mexican American teenagers danced there under one roof. You got there in an old Chevrolet, with dice in the window.',
    proof: ['p|El_Monte_Legion_Stadium|auditorium and gymnasium', 'p|El_Monte_Legion_Stadium|Boxing and wrestling', 'p|El_Monte_Legion_Stadium|Chicano kids', 'w|Cars|Chev'],
    close: 'It was the world before he was famous. He kept the engine running for the rest of his life.',
    stops: [
      s('uncle-meat', ['Dog Breath, In The Year Of The Plague', 'Cruising For Burgers'], 'Dog Breath is really a car song: a Chevy from 1939, all dressed up, on its way to the dance in El Monte.', ['t|El Monte Legion Stadium', 't|Fuzzy Dice']),
      s('chunga', ['Would You Go All The Way?'], 'A night at the movies. The young man has white socks, a gold watch and a 1955 Chevy, which his brother has just stolen.', ['t|\'55 Chevy']),
      s('just-another', ['Dog Breath'], 'The old Chevy again, live and louder.', ['t|El Monte Legion Stadium']),
      s('dance-me-this', ['Pachuco Gavotte'], 'His last word on it, by computer. Pachucos were the sharp-dressed Mexican American boys of Los Angeles; a gavotte was danced at the court of the French king. The title puts them on the same floor.', ['a|Pachuco Gavotte', 'p|Pachuco|zoot suit', 'p|Gavotte|court of Louis XIV'], { sure: 'fans' })
    ]
  },
  {
    id: 'gasmasks', name: 'Gas masks', short: 'Gas masks',
    ask: 'Where do the gas masks come from?',
    intro: 'From his childhood. His father worked at a place in Maryland where poison gas was made for the war. There was a mask for each of them in the closet. For the boy it was a space helmet, until he opened it with a can opener.',
    proof: ['n|Weasels_Ripped_My_Flesh|Edgewood', 'n|Weasels_Ripped_My_Flesh|space helmet', 'n|Weasels_Ripped_My_Flesh|can opener'],
    close: 'Other children had a ball.',
    stops: [
      s('weasels', ['Prelude To The Afternoon Of A Sexually Aroused Gas Mask'], 'The title takes a dreamy piece by Debussy and puts a gas mask in it. The music snorts accordingly.', ['a|Gas Mask', 'n|Weasels_Ripped_My_Flesh|government manufactured poison gas']),
      s('baby-snakes', [], 'In the film his old bass player Roy Estrada falls in love with one. In the credits it stands behind his name like an instrument.', ['w|Gas_masks|Roy Estrada']),
      s('joes-garage', [], 'Inside the sleeve there is a picture of a group of men, all with masks on.', ['w|Gas_masks|men wearing gas masks'])
    ]
  },
  {
    id: 'chrome', name: 'Chrome and plastic', short: 'Chrome, plastic',
    ask: 'Why is everything so shiny?',
    intro: 'Chrome is what a car wears to look expensive. Plastic is what people turn into when they do the same. Between the two he found most of America.',
    close: 'Real or plastic? It is the poncho question again, with a better polish.',
    stops: [
      s('absolutely-free', ['Plastic People'], 'The first song on the record finds plastic people wherever it looks. And if you think it means somebody else, it says, go home and look again.', ['t|plastic', 't|someone else']),
      s('money', ['Mom & Dad', 'The Chrome Plated Megaphone Of Destiny'], 'Plastic parents, in a truly sad song. The record ends with a piece named after a chrome-plated megaphone. Before you listen to it, says the sleeve, please read a story by Kafka.', ['t|plastic', 'a|Chrome Plated Megaphone', 'p|We%27re_Only_in_It_for_the_Money|In the Penal Colony']),
      s('bongo-fury', ['Muffin Man'], 'The spoon in the muffin kitchen is oversized, and made of chrome.', ['t|chrome spoon']),
      s('sheik', ['The Sheik Yerbouti Tango'], 'At the very end of this guitar solo a listener has found a scrap of the Chrome Plated Megaphone.', ['t|Chrome Plated Megaphone', 'n|Sheik_Yerbouti|final collage segment'], { sure: 'notes' }),
      s('joes-garage', ['A Token Of My Extreme', 'Stick It Out', 'Sy Borg'], 'Joe falls in love with a household machine. It is part vacuum cleaner, part chrome piggy bank, and very shiny.', ['t|chrome piggy bank']),
      s('stage-1', ['Plastic People'], 'Plastic People as it began: new words, sung to the tune of Louie Louie.', ['t|Louie Louie', 't|plastic'])
    ]
  },
  {
    id: 'hippies', name: 'Flower power', short: 'Flower power',
    ask: 'Was he a hippie?',
    intro: 'He had the hair. But he wanted no drugs around him, apart from coffee and cigarettes, and he took flower power for a uniform like any other.',
    proof: ['w|Drugs|other than caffeine and nicotine', 'p|Frank_Zappa|disapproved of recreational drug use'],
    close: 'Every generation got it from him in turn. The hippies only happened to be first in line.',
    stops: [
      s('money', ['Who Needs The Peace Corps?', 'Flower Punk', 'Absolutely Free'], 'Summer 1967. While everyone puts on beads, he makes a record about people who put on beads. Even the cover makes fun of Sgt. Pepper.', ['t|hippies', 't|Flower Power', "p|We%27re_Only_in_It_for_the_Money|Sgt. Pepper"]),
      s('you-are', ['Teen-age Wind'], 'A teenager dreams of total freedom. Step one is finding somebody who will drive to the Grateful Dead.', ['t|Grateful Dead']),
      s('prevention', ["We're Turning Again"], 'The sixties are coming back into fashion. He goes through all the heroes one by one, and he is not kind.', ['t|flowers', 't|Purple Haze|HAZE']),
      s('best-band', ['Who Needs The Peace Corps?'], 'The song about the phony hippies again, on the tour of 1988, with a brass section.', ['t|hippies', 'a|1988']),
      s('stage-6', ["We're Turning Again"], 'The unkind song once more, with horns.', ['a|We.re Turning Again'])
    ]
  },
  {
    id: 'presidents', name: 'Presidents', short: 'Presidents',
    ask: 'Did he like any of them?',
    intro: 'Not much. They come and go, and most of them get a song, or at least a rude remark. At one point he thought about running for president himself.',
    proof: ['p|Frank_Zappa|considered running for president', 'p|Frank_Zappa|registration booths at his concerts'],
    close: 'He never ran. But on his record sleeves he told people to vote, and in 1988 you could sign up for it at his concerts.',
    stops: [
      s('absolutely-free', ['Plastic People'], 'The record opens by announcing the President of the United States. He has not much to say.', ['t|President of the United States']),
      s('ahead', ['Agency Man'], 'London, 1968: a song that asks an advertising man to market the next president, the way you sell soap.', ['t|president, agency man']),
      s('roxy', ['Son Of Orange County'], 'May 1974, three months before Nixon gives up. An old song about a fool gets one new line, and it is the President’s own.', ['t|not a crook', 't|May 11, 1974']),
      s('stage-3', ["Dickie's Such An Asshole"], 'The blues for Nixon and his tapes when it was new: December 1973, in the middle of the Watergate affair.', ['t|tapes', 't|1973']),
      s('humor', ['Hot-Plate Heaven At The Green Hotel'], 'The Reagan years, seen from a cheap room with one hot plate to cook on.', ['t|TRICKLE DOWN', 't|Presidential']),
      s('broadway', ["Dickie's Such An Asshole", "When The Lie's So Big", 'The Untouchables'], 'Election year 1988. An old blues about Nixon is taken out again because it still fits, and Reagan’s men are read out like a list of gangsters.', ['t|Ronald Reagan', 't|REAGAN!']),
      s('civilization', ['Reagan At Bitburg'], 'No words. The title is about a visit in 1985, when Reagan laid a wreath at a German cemetery where SS men are buried too.', ['a|Reagan At Bitburg', 'p|Bitburg_controversy|Waffen-SS', 'p|Bitburg_controversy|Wreath'])
    ]
  },
  {
    id: 'dances', name: 'Dances and disco', short: 'Dances',
    ask: 'Are we supposed to dance to this?',
    intro: 'You are welcome to try. He liked to get people up on the stage to dance, and then he gave them rhythms that nobody has the legs for.',
    proof: ['b|Roxy_and_Elsewhere|twitch around'],
    close: 'In 1992 a real dancer, Louise Lecavalier, took on one of his fastest pieces, G-Spot Tornado, in front of an orchestra. So somebody can.',
    stops: [
      s('fillmore', ['The Mud Shark'], 'A dancing lesson based on a fish.', ['t|Dancing Lesson']),
      s('just-another', ['Billy The Mountain'], 'The superhero Studebaker Hoch has his own dancing lesson too. It ends in prayer.', ['t|Dancing Lesson']),
      s('roxy', ["Be-Bop Tango (Of The Old Jazzmen's Church)"], 'People from the audience are called on stage and told to twitch along with the fast little notes of George Duke, who plays and sings them.', ['t|dance', 't|Carl|Rick|Jane|Brenda|name']),
      s('zoot', ['Disco Boy'], 'The king of the disco keeps running to the bathroom to comb his hair. There might be dandruff.', ['t|Comb your hair', 't|dandruff']),
      s('new-york', ['Black Page #2'], 'One of his hardest pieces, in what he calls the easy version: over a disco beat. Then he asks if anybody danced.', ['t|disco', 't|The Easy', 't|Did anybody dance']),
      s('sheik', ["Dancin' Fool"], 'A man with one short leg goes to the disco all the same. The leg was his own: it had healed that way after he was pushed off a stage in 1971. And the discos played it.', ['t|disco', 'p|Frank_Zappa|shorter than the other', "p|Sheik_Yerbouti|popular disco hit"]),
      s('tinsel', ['Dance Contest'], 'Another contest on stage. Butch and Lena from the audience are couple number one.', ['t|dance contest', 't|couple number one'])
    ]
  },
  {
    id: 'road', name: 'Life on the road', short: 'On the road',
    ask: 'Is touring really like that?',
    intro: 'Hotels, airports, buses, groupies, colds and boredom. Other people leave that part out. He made it one of his main subjects.',
    proof: ['p|Frank_Zappa|on the road as a rock'],
    close: 'His summary was a film: touring can make you crazy. That is also the only plot it has.',
    stops: [
      s('chunga', ['Road Ladies', 'Would You Go All The Way?'], 'A blues for lonely musicians and the people they meet. It mentions the doctor.', ['t|road', 't|doctor']),
      s('fillmore', ['What Kind Of Girl Do You Think We Are?', 'Do You Like My New Car?'], 'A little play about a pop star with a hit in the charts and the girls who want proof of it. One singer plays the star, the other the girl, and the band plays her friends.', ['t|groupie', 't|charts|hit', 't|my girlfriend Jim']),
      s('motels', ['Touring Can Make You Crazy', 'This Town Is A Sealed Tuna Sandwich (Prologue)'], 'A film about a band that has been on the road so long that every town is the same town.', ['a|Touring Can Make You Crazy', 't|town']),
      s('joes-garage', ['Crew Slut', 'On The Bus'], 'Mary leaves Joe for the road crew of a big rock band. It does not end well for her.', ['a|On The Bus', 't|bus']),
      s('stage-1', ['The Florida Airport Tape', 'The Groupie Routine'], 'The series of live records opens at an airport, with a few men, a tape machine and a story about being sick on stage.', ['t|airport in Florida', 't|1970']),
      s('playground', ['The Motel Room', '"Don\'t Take Me Down"', 'The London Cab Tape'], 'A good half hour of it, spread over two discs. He had a tape machine running in hotel rooms, bars and dressing rooms. It is a documentary about a rock tour, with nothing to see.', ['a|The Motel Room', 'a|London Cab Tape'])
    ]
  },
  {
    id: 'television', name: 'Television tunes', short: 'TV tunes',
    ask: 'Do I know that from television?',
    intro: 'Four notes from a police series mean trouble. The tune of The Twilight Zone means that something is not quite right. He used such tunes like road signs: everybody in America could read them.',
    close: 'He called such sounds American icons: put one next to any words, and the words mean something else. Louie Louie was on his list too.',
    proof: ['p|Louie_Louie|Archetypal American Musical Icons'],
    stops: [
      s('just-another', ['Billy The Mountain'], 'The music of the Tonight Show marches through, and half a dozen other well-known tunes with it.', ["t|Johnny's Theme", 't|Pomp and Circumstance', 't|Over The Rainbow'], { sure: 'notes' }),
      s('over-nite', ["I'm The Slime"], 'The television itself is speaking: it is the stuff that comes out of the set and rules you.', ['t|TV set|video']),
      s('apostrophe', ['Stink-Foot'], 'Danger: the four notes of the police series Dragnet, for a pair of feet.', ['t|Dragnet'], { sure: 'notes' }),
      s('roxy', ["Be-Bop Tango (Of The Old Jazzmen's Church)"], 'Dragnet again.', ['t|Dragnet'], { sure: 'notes' }),
      s('new-york', ["I'm The Slime"], 'The voice of the television is now a real one: Don Pardo, the announcer of Saturday Night Live, reads the threats himself.', ['t|Don Pardo', 'p|Zappa_in_New_York|Saturday Night Live']),
      s('drowning-witch', ['Drowning Witch'], 'Dragnet, plus the jingle of a fruit drink.', ['t|Dragnet', 't|Hawaiian Punch'], { sure: 'notes' }),
      s('utopia', ['The Radio Is Broken'], 'No tune but the whole thing: cheap space movies in one song. The equipment fails whenever it is needed, and the same member of the crew dies every time.', ['t|radio is broken', 't|navigator']),
      s('humor', ["Tinsel-Town Rebellion"], 'I Love Lucy and The Twilight Zone, among many others, in one song about the music business.', ['t|I Love Lucy', 't|Twilight Zone'], { sure: 'notes' }),
      s('broadway', ["Rhymin' Man"], 'More than a dozen well-known tunes in four minutes, one behind almost every line. Mission: Impossible, The Twilight Zone, Chopin’s funeral march.', ['t|Mission: Impossible', 't|Twilight Zone', 't|Marche Fun'], { sure: 'notes' }),
      s('best-band', ['Theme From "Bonanza"'], 'A whole cowboy series in twenty-eight seconds, played straight.', ['a|Bonanza']),
      s('jazz-noise', ['Stinkfoot', 'Strictly Genteel'], 'Dragnet for the feet, as always, and Batman in the grand finale.', ['t|Dragnet', 't|Batman'], { sure: 'notes' })
    ]
  },
  {
    id: 'unions', name: 'Union cards', short: 'Unions',
    ask: 'What did unions do to him?',
    intro: 'He paid a lot of musicians in his life, and he had strong views about people who watch the clock while they play.',
    proof: ['p|Jazz_from_Hell|Synclavier', 'p|Jazz_from_Hell|except .St. Etienne'],
    close: 'He answered in his own way. In 1986 he made a record on which a computer is the band, for all but one piece.',
    stops: [
      s('chunga', ['Rudy Wants To Buy Yez A Drink'], 'The friendly man from the musicians’ union drops in to see who has not paid. That bulge, he explains, is a gun.', ['t|union', 't|a gun']),
      s('sheik', ['Flakes'], 'California, land of repairmen who do not repair anything. The guitarist Adrian Belew does Bob Dylan, and he complains too.', ['t|unions', 'n|Sheik_Yerbouti|Dylan']),
      s('utopia', ['Stick Together'], 'A song against unions that have forgotten who they are for.', ['t|union']),
      s('prevention', ['Yo Cats'], 'A love letter to well-paid studio players who keep an eye on the clock, do not worry about being in tune, and go home.', ['t|union', 't|watch']),
      s('stage-4', ['Stick Together'], 'The union song, live in 1984.', ['a|Stick Together', 't|1984'])
    ]
  },
  {
    id: 'strangetime', name: 'Strange time', short: 'Strange time',
    ask: 'How can they play together if they never met?',
    intro: 'Take a guitar solo from one evening and a drum track from another year, and lay one on the other. They should not fit. Sometimes they fit better than anything you could plan. He called it xenochrony, from the Greek for strange and time.',
    proof: ['p|Xenochrony|xenos', 'p|Xenochrony|chronos'],
    close: 'It is the purest form of the whole idea: a piece of one record goes to live inside another, and nobody inside notices.',
    stops: [
      s('zoot', ['Friendly Little Finger'], 'One of the first: a solo he had played to warm up in a dressing room, laid over drums left over from another piece.', ['n|Zoot_Allures|Hofstra', 'n|Zoot_Allures|drum track out-take']),
      s('sheik', ['Rubber Shirt'], 'Bass and drums seem to listen to each other with great care. Each was played for a different song. They first met on tape.', ['n|Sheik_Yerbouti|peeled off the Swedish master', 'n|Sheik_Yerbouti|never actually happ']),
      s('joes-garage', ['Outside Now', 'Keep It Greasey', 'Packard Goose'], 'The big experiment: except in two songs, every guitar solo on the record comes from some concert and some other piece.', ['p|Joe%27s_Garage|xenochronous except']),
      s('shut-up', ['five-five-FIVE', 'Shut Up \'N Play Yer Guitar'], 'Here you can hear what the raw material was: solo after solo, cut out of concerts like stamps.', ['a|Guitar solo from Inca Roads'])
    ]
  },
  {
    id: 'computer', name: 'The computer band', short: 'Computer',
    ask: 'Who is playing this?',
    intro: 'Nobody. In the 1980s he worked with the Synclavier, a music computer that could cost as much as a house. It played whatever he wrote, at once, without a mistake and without a trumpet player.',
    proof: ['w|Synclavier|Synclavier', 'p|Synclavier|\\$200,000'],
    close: 'Along the way he met some people who could keep up with the machine. The Yellow Shark is what came of it.',
    stops: [
      s('stranger', ['The Girl In The Magnesium Dress', 'Love Story', 'Jonestown'], 'Side by side with a real orchestra from Paris sits the first computer music he released. On the sleeve it has a proud name, the Barking Pumpkin Digital Gratification Consort.', ['t|Digital Gratification Consort']),
      s('francesco', [], 'The machine plays the polite string trios of an Italian from the 1700s.', ['p|Francesco_Zappa|Synclavier']),
      s('prevention', ['Little Beige Sambo', 'Aerobics In Bondage', 'Porn Wars'], 'It learns to work with voices. In Porn Wars it chops up a hearing of the American Senate.', ['t|Synclavier', 't|Senator']),
      s('jazz-hell', ['Night School', 'G-Spot Tornado'], 'A whole record of it, with one real guitar solo. It won him his first Grammy: best rock instrumental, for a computer.', ['p|Frank_Zappa|first Grammy Award in 1988', 'p|Frank_Zappa|one live guitar solo']),
      s('civilization', ['Put A Motor In Yourself', 'N-Lite'], 'The big late work. Many of the sounds in the computer now come from real players, who recorded them for him one by one.', ['p|Civilization_Phaze_III|Synclavier', 'p|Civilization_Phaze_III|originally recorded by Ensemble Modern']),
      s('dance-me-this', ['Dance Me This', 'Rykoniki'], 'And one more, finished in his last year, on the shelf until 2015.', ['n|Dance_Me_This|last album Frank Zappa completed', 'p|Dance_Me_This|2015'])
    ]
  },
  {
    id: 'fourway', name: 'One box, four records', short: 'The sawn-up box',
    ask: 'Why do I own this song twice?',
    intro: 'In 1977 he wanted to bring out a box of four records called Läther. His old record company said that the music belonged to them, and that was the end of the box. So he went to a radio station, played all of it on the air and told people to tape it. Then the company sold it in slices, three of them with covers he had not chosen.',
    proof: ['p|L%C3%A4ther|record the broadcast', 'p|Zappa_in_New_York|claimed ownership of the material', 'p|Studio_Tan|not approved by Zappa'],
    close: 'So when you meet the same recording on two records here, it is not a mistake. It is a lawsuit.',
    stops: [
      s('new-york', ["Punky's Whips", 'The Black Page Drum Solo/Black Page #1'], 'Slice one. It was hardly in stores when the company called it back, took out the song about Punky Meadows and put it out again.', ['p|Zappa_in_New_York|almost immediately recalled', 'p|Zappa_in_New_York|one of the longest songs']),
      s('studio-tan', ['The Adventures Of Greggery Peccary', 'RDNZL'], 'Slice two. It came out without the name of a single musician.', ['p|Studio_Tan|no musician or songwriting credits']),
      s('sleep-dirt', ['Filthy Habits', 'Time Is Money', 'The Ocean Is The Ultimate Solution'], 'Slice three. He had wanted to call it Hot Rats III. The company chose a title of its own.', ['p|Sleep_Dirt|Hot Rats III']),
      s('orchestral', ["Pedro's Dowry", 'Duke Of Prunes'], 'Slice four, the orchestra. By now it was 1979.', ['p|Orchestral_Favorites|Läther']),
      s('lather', ['Re-gyptian Strut', 'The Purple Lagoon'], 'At last the music appears as he had planned it, on three CDs, almost three years after his death.', ['p|L%C3%A4ther|three-CD set', 'p|L%C3%A4ther|September 24, 1996'])
    ]
  },
  {
    id: 'leather', name: 'Talk between the songs', short: 'Small talk',
    ask: 'Who are those people whispering?',
    intro: 'Between two pieces somebody clears his throat and says something about leather. It sounds like a mistake. It is glue: the same few conversations hold together records that are years apart.',
    close: 'Most bands cut out the talking. He kept it in a drawer and labeled it.',
    stops: [
      s('lumpy-gravy', ['Bit Of Nostalgia', 'Switching Girls', 'At The Gas Station'], 'The first big conversation: friends with their heads in a piano.', ['a|piano|Motorhead:']),
      s('sheik', ['What Ever Happened To All The Fun In The World', 'Wait A Minute'], 'Three voices in search of something real to get into. One of them suggests leather.', ['t|Bozzio', 't|LEATHER|leather']),
      s('shut-up', ['Hog Heaven', "Shut Up 'N Play Yer Guitar"], 'The three voices with the leather again, a few seconds at a time, between guitar solos. Once the people from inside the piano drop in too.', ['t|leather conversation', 'a|Davy Moire.voice', 'a|People inside the piano'], { sure: 'notes' }),
      s('lather', ['Re-gyptian Strut', "Tryin' To Grow A Chin"], 'This is where the leather talk comes from: a box of four records, held together by it. It even gave the box its name, Läther, which is said like “leather”.', ['t|LEATHER', 'p|L%C3%A4ther|bits of comic dialog']),
      s('civilization', ['"This Is Phaze III"', '"Oh-Umm"', '"A Very Nice Body"'], 'The piano people, with a story this time: outside something terrible is going on, so they stay in.', ['t|piano', 'p|Civilization_Phaze_III|piano'])
    ]
  },
  {
    id: 'approximate', name: 'Approximate', short: 'Approximate',
    ask: 'Are they making this up?',
    intro: 'Half of it. In this piece the rhythm is written down exactly, but every player picks his own notes. You hear a band that is perfectly together and completely apart.',
    proof: ['g|Approximate|choose their own pitches'],
    close: 'A game with one rule. Listen for the rhythm: it is always the same, whatever they do to it.',
    stops: [
      s('stage-2', ['Approximate'], 'He explains it to an audience in Helsinki. First with instruments, then with voices, then with the feet.', ['t|with the mouth', 't|With the feet']),
      s('new-york', ['The Purple Lagoon/Approximate'], 'Here it hides inside another piece, The Purple Lagoon, which goes on for a quarter of an hour. The record does not even mention it. The CD of 1991 does.', ['a|Purple Lagoon/Approximate', 'n|Zappa_In_New_York|Approximate—ZINY .CD, 1991']),
      s('stage-4', ['Approximate'], 'The short version, from the summer of 1982: all over in less than two minutes.', ['a|Approximate 1:49', 't|July \\d+, 1982'])
    ]
  },
  {
    id: 'talksinging', name: 'Talking in tune', short: 'Talk-singing',
    ask: 'Is he singing or talking?',
    intro: 'On some evenings he would begin to talk in a sing-song voice, about the news of the day or something that had happened in the hall, and the keyboard player had to follow with chords. In the band it was called meltdown.',
    proof: ['n|The_Man_From_Utopia|this thing called meltdown', 'n|The_Man_From_Utopia|singsong tone of voice', 'p|Frank_Zappa|sprechstimme'],
    close: 'Composers have a serious word for this, Sprechstimme: a voice halfway between singing and talking.',
    stops: [
      s('drowning-witch', ['Drowning Witch'], 'The story of a witch in the sea, half told, half sung. Small fish have moved into her face.', ['t|Sardines', 'g|Drowning_Witch|meltdown']),
      s('utopia', ['The Dangerous Kitchen', 'The Jazz Discharge Party Hats'], 'A kitchen that nobody has cleaned for far too long. He goes through it item by item. Later the guitarist Steve Vai wrote the talking down as notes and played along with all of it, syllable by syllable.', ['n|The_Man_From_Utopia|transcribed that part', 't|kitchen', 't|Steve Vai.guitar overdubs', 'p|The_Man_from_Utopia|every word and syllable']),
      s('them-or-us', ['Truck Driver Divorce'], 'A sad country story about a truck driver and his wife, half told, half sung.', ['t|truck driver divorce']),
      s('stage-1', ['The Dangerous Kitchen'], 'The kitchen once more, live in New York in August 1984. It is no cleaner.', ['t|kitchen', 't|August 26, 1984'])
    ]
  },
  {
    id: 'hunchentoot', name: 'The spider musical', short: 'Spider musical',
    ask: 'Which musical?',
    intro: 'In 1972 he sat in a wheelchair with a broken leg and wrote. One of the things he wrote was a stage musical called Hunchentoot, with a giant spider and a Queen of Cosmic Greed. It never reached a stage. The songs moved out to other records.',
    proof: ['n|Sleep_Dirt|I was in the wheelchair', 'p|Sleep_Dirt|Queen of Cosmic Greed', 'p|Sleep_Dirt|never completed'],
    close: 'He rarely threw anything away. If the house is never built, you can still use the doors.',
    stops: [
      s('sleep-dirt', ['Flambay', 'Spider Of Destiny', 'Time Is Money'], 'Three songs for the queen, who is in love with the spider. On the first edition there was no singing and no explanation. The words came with the CD in 1991.', ['t|Thana Harris.vocals', 't|Hunchentoot, my love', 'p|Sleep_Dirt|entirely instrumental']),
      s('them-or-us', ['Planet Of My Dreams'], 'One more song from the musical. The piano was recorded in 1974 and waited in a drawer. Bob Harris sings it as if the future of mankind depended on it.', ['n|Sleep_Dirt|Planet Of My Dreams', 't|December 1974', 't|George Duke.piano', 't|Bob Harris'])
    ]
  }
];
