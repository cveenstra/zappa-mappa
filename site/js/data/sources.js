// Where the facts on this map were looked up. The words are ours, the digging was done by others.
export const SOURCES = [
  { id: 'donlope', name: 'Information Is Not Knowledge', by: 'Román García Albertos', url: 'https://www.donlope.net/fz/', what: 'Track lists, notes and song histories. Most look-ups on this map lead here.' },
  { id: 'jawaka', name: 'Zappa Wiki Jawaka', by: 'written by fans', url: 'https://wiki.killuglyradio.com/', what: 'Pages about dogs, sofas, tweezers and everything else that comes back.' },
  { id: 'wikipedia', name: 'Wikipedia', by: '', url: 'https://en.wikipedia.org/wiki/Frank_Zappa', what: 'Dates, charts, and what happened around the records.' },
  { id: 'piko', name: 'Network Zappa', by: 'Cameron Piko', url: 'https://piko.com.au/in-disciplined/network-zappa/', what: 'Another map of the same country: every tune and who quotes it. Go there next.' }
];
export const siteOf = (url) => (url.includes('donlope') ? 'donlope.net' : url.includes('killugly') ? 'Zappa Wiki' : url.includes('wikipedia') ? 'Wikipedia' : new URL(url).hostname);
export const SURE = {
  plain: { name: 'Easy to check', long: 'You can see or hear it for yourself.' },
  notes: { name: 'Written down', long: 'Patient listeners have noted the exact place.' },
  fans: { name: 'Fans say so', long: 'People putting two and two together. Good guess, no more.' }
};
export const RUDE = ['Nothing rude', 'A bit rude', 'Very rude'];
