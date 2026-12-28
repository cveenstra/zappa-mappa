# The Zappa Mappa

**Every stop is a record. Every line is an idea he kept coming back to.**

Open it: **https://cveenstra.github.io/zappa-mappa/**

![The map: eight colored lines run past 62 records](docs/map.png)

Frank Zappa treated all his records as one big work. A dog, a sofa, a tune or a joke from 1966 can turn up again in 1974 and in 1993. He called this conceptual continuity. It is great fun once you see it, and hard to see when you are new. This is a map for getting in and finding your way.

## How to use it

- **Map.** 62 records as stops, oldest first. Eight colored lines for the eight biggest ideas: doo-wop, dogs, the composer, the brain police, tunes that come back, sofas, preachers, and monsters. A white dot means the idea turns up on that record. A green lamp is a good place to get on, a red lamp means later.
- **Bites.** The whole elephant in 457 small bites. Tap, and you get the next small piece, always connected to the one before. Your place is kept on your device.
- **Start.** Tell it what you like, and you get three records, the easiest first.
- **Lines.** The eight big ideas and 39 smaller ones: snow, ponchos, tweezers, muffins, gas masks, a mountain with a wife.
- **Link it with…** On the card of a record. Tap a second one, and you see what ties the two together.
- **Find.** Records, songs, ideas, and the people who play. Every song shows all the records it is on, even under another name. Slips in the spelling are forgiven.
- **You.** What you have eaten and heard, and good next stops.

It works on phones and computers and without a signal once it has been opened. Nothing you do is sent anywhere.

## What is on it

Every album from Zappa's lifetime, with a set like *Joe's Garage* as one stop, and eight later ones, most of them finished or planned by himself. One best-of, three boxes of old records, and more than sixty albums put together after he died are not here.

## Where the facts come from

Every claim on the map names the pages where it was looked up, and says how sure it is: *Easy to check*, *Written down*, or *Fans say so*. The digging was done by others:

- [Information Is Not Knowledge](https://www.donlope.net/fz/) by Román García Albertos: track lists, notes, song histories
- [Zappa Wiki Jawaka](https://wiki.killuglyradio.com/), written by fans
- [Wikipedia](https://en.wikipedia.org/wiki/Frank_Zappa)
- twelve published guides for beginners, listed in the map under About

When all of it was written, every text was held against those pages once more, and what said more than its source was cut back.

Cameron Piko's [Network Zappa](https://piko.com.au/in-disciplined/network-zappa/) is another map of the same country, with every tune and who quotes it. Go there next.

This is an unofficial map, made for fun. It has nothing to do with the Zappa family or their companies. The words and drawings are its own. There are no lyrics, covers or recordings in it.

## Run it

You need [Node](https://nodejs.org) 22 or newer.

```sh
npm install
npm start
```

Then open the address it prints. The map itself is everything in `site/`: plain HTML, CSS and JavaScript, with no build step and no libraries.

## How it is put together

| Where | What |
| --- | --- |
| `site/js/data/` | The facts: records, ideas and their stops, ways in, guides. |
| `site/js/core/` | The rules, as functions without side effects: the geometry of the map, pages that fit the window, ways between records, bites, progress. |
| `site/js/ui/` | From an address to what is on the screen, as text. |
| `site/js/app.js` | The thin outside: the window, keys, taps, saving. |
| `docs/evidence.json` | Every claim, the page where it was looked up, and how often the search found it there. |

After a change in `site/`, run `npm run stamp`. It tells the offline copy that something is new.

`tools/proof.mjs` and `tools/tracks.mjs` look things up in saved copies of the source pages. Those copies are other people's work, so they are not in this repository.

## Checks

| Command | What it proves |
| --- | --- |
| `npm test` | Every song is on the record where the map says it is, every claim has a source, every link leads somewhere, the rules hold. |
| `npm run check:trip` | A robot uses the map like a person: taps, keys, swipes, reload, a second window, no signal. |
| `npm run check:walk` | Every screen in 18 window sizes: nothing scrolls, nothing is cut off, covered or too small. |
| `npm run wide` | The same walk with letters a hair wider, as other systems draw them. |
| `npm run check:breaks` | The checks notice when the map is broken on purpose. |

GitHub runs all of them on each push, except `wide`: its letters are wider anyway. If they pass, `main` goes online.

The fonts are Barlow and Shrikhand, both under the SIL Open Font License (`site/fonts/`).
