// Twelve published guides and best-of lists. `picks` = albums they send people to; `later` = albums they tell beginners to leave for later.
export const GUIDES = [
  { id: 'avclub', name: 'The A.V. Club', url: 'https://www.avclub.com/where-to-dive-into-frank-zappa-s-weird-unwieldy-discog-1798232804', picks: ['freak-out', 'hot-rats', 'apostrophe', 'sheik', 'joes-garage', 'roxy', 'stage-2'], later: ['utopia', 'drowning-witch', 'thing-fish'] },
  { id: 'treble', name: 'Treble', url: 'https://www.treblezine.com/beginners-guide-frank-zappa/', picks: ['hot-rats', 'apostrophe', 'one-size', 'zoot', 'drowning-witch', 'freak-out', 'joes-garage', 'over-nite'], later: ['stage-4', 'shut-up'] },
  { id: 'l4lm', name: 'Live For Live Music', url: 'https://liveforlivemusic.com/features/where-do-i-start-a-jam-fans-guide-to-frank-zappa/', picks: ['hot-rats', 'fillmore', 'wazoo', 'roxy', 'you-are'], later: [] },
  { id: 'critics', name: 'Critics At Large', url: 'https://www.criticsatlarge.ca/2013/12/zappa-101-primer.html', picks: ['over-nite', 'sheik', 'one-size', 'bongo-fury', 'wazoo', 'broadway', 'best-band', 'hot-rats', 'yellow-shark', 'weasels'], later: [] },
  { id: 'echoes', name: 'Echoes And Dust', url: 'https://echoesanddust.com/2016/02/echoes-of-the-past-frank-zappa/', picks: ['money', 'hot-rats', 'one-size', 'joes-garage', 'yellow-shark', 'lather'], later: ['civilization'] },
  { id: 'demo', name: 'Demo Magazine', url: 'https://www.demomagazine.ca/blog/an-introductory-guide-to-frank-zappa', picks: ['freak-out', 'hot-rats', 'apostrophe', 'one-size', 'joes-garage', 'roxy'], later: [] },
  { id: 'guitarplayer', name: 'Guitar Player', url: 'https://www.guitarplayer.com/players/a-beginners-guide-to-frank-zappa', picks: ['hot-rats', 'roxy', 'joes-garage', 'jazz-hell', 'jazz-noise'], later: [] },
  { id: 'louder', name: 'Louder', url: 'https://www.loudersound.com/features/frank-zappa-a-guide-to-his-best-albums', picks: ['one-size', 'wazoo', 'money', 'zoot', 'over-nite', 'hot-rats', 'sheik', 'apostrophe'], later: ['utopia', 'guitar'] },
  { id: 'mojo', name: 'MOJO (top ten)', url: 'https://www.mojo4music.com/articles/the-mojo-list/frank-zappas-greatest-albums-ranked', picks: ['freak-out', 'hot-rats', 'one-size', 'roxy', 'lather', 'lumpy-gravy', 'joes-garage', 'chunga', 'uncle-meat', 'yellow-shark'], later: [] },
  { id: 'paste', name: 'Paste (five songs)', url: 'https://www.pastemagazine.com/music/five-zappa-songs-for-people-who-dont-get-zappa', picks: ['apostrophe', 'hot-rats', 'over-nite', 'shut-up', 'sleep-dirt'], later: [] },
  { id: 'vinyl', name: 'The Vinyl Factory (ten records)', url: 'https://thevinylfactory.com/features/the-audacious-disruptive-genius-of-frank-zappa-in-10-records/', picks: ['freak-out', 'absolutely-free', 'ruben', 'hot-rats', 'uncle-meat', 'weasels', 'roxy', 'shut-up', 'lso', 'jazz-hell'], later: [] },
  { id: 'reader', name: 'San Diego Reader', url: 'https://www.sandiegoreader.com/news/2013/dec/03/blurt-ten-best-frank-zappa-albums/', picks: ['over-nite', 'apostrophe', 'drowning-witch', 'joes-garage', 'roxy', 'money', 'weasels', 'bongo-fury', 'just-another'], later: [] }
];

// A green lamp: at least this many of the twelve send people here.
export const GREEN_FROM = 5;

const count = (id) => GUIDES.filter((g) => g.picks.includes(id)).length;
export const guideCount = count;
export const namedBy = (id) => GUIDES.filter((g) => g.picks.includes(id)).map((g) => g.name);
export const warnedBy = (id) => GUIDES.filter((g) => g.later.includes(id)).map((g) => g.name);
