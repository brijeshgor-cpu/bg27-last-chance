# BG27 Last Chance: Lost in Space

A fast survival card game you play in the browser: you against three AI astronauts aboard a damaged spaceship. Don't run out of oxygen.

**Play:** open `index.html` in any modern browser. No build step, no install.

## The story

Four astronauts are trapped aboard a damaged spaceship. Each starts with one oxygen tank and one Shield. Every draw is a gamble: a hidden Oxygen Leak could be next. The last astronaut with oxygen wins.

## Rules

1. Four players, each starting with **one oxygen tank**, **one Shield** and four other safe cards. Leaks and Alien Attacks are never dealt; they all start hidden in the draw pile.
2. On your turn, play as many action cards as you like, or none.
3. Then draw one card. Drawing ends your turn (Rocket Boost and Alien Invasion end it without drawing).
4. Draw an **Oxygen Leak or Alien Attack** and it hits you at once. If you hold a Shield it's used straight away (it goes to the discard pile). With no Shield you lose a tank.
5. If you survive, the Leak or Alien Attack goes back into the draw pile at a random spot. Lose your last tank and you're out; the card that knocked you out leaves the game.
6. There is always **one fewer Leak and one fewer Alien Attack in the draw pile than astronauts left**: 3 of each with 4 players, 2 with 3, 1 with 2. When someone is knocked out, extras are removed from the draw pile.
7. The last player remaining wins.

Oxygen Tank cards add tanks, up to three. When the draw pile runs out, the discard pile is shuffled into a new one.

## The deck (68 cards)

| Card | Qty | Effect |
|---|---|---|
| Oxygen Leak | 3 | Lose 1 oxygen tank (when drawn). Always one fewer than players left. |
| Shield | 7 | One in each starting hand, three in the draw pile. Used automatically against a Leak or Alien Attack. |
| Oxygen Tank | 3 | Gain 1 oxygen tank (max 3). |
| Alien Attack | 3 | Lose 1 oxygen tank (when drawn). Works like a Leak and goes back into the draw pile if you survive. Always one fewer than players left. |
| Radar | 4 | Look at the next 3 cards. |
| Shuffle | 4 | Shuffle the draw pile. |
| Space Thief | 4 | Steal a random card from another player. |
| Rocket Boost | 4 | End your turn without drawing a card. |
| Black Hole | 3 | Everyone passes a random card to the next player in turn order. |
| Space Magnet | 3 | Take a random action card or Shield from the discard pile. |
| Alien Invasion | 3 | Choose someone to draw two cards now. Your turn ends without drawing. |
| Gravity | 3 | Swap the top and bottom cards of the draw pile. |
| Space collectibles | 24 | Moon Rock, Comet, Satellite, Space Cat, Ringed Planet, Nebula (4 of each). No action alone: see below. |

### Pairs and trios

The six collectible designs do nothing on their own. On your turn, before you draw:

- **Pair** (two of the same design): pick a rival; they give you a random card.
- **Trio** (three of the same design): pick a rival; you take one of their oxygen tanks. A Shield can't block it. If you're already at three tanks, they still lose one.

Matching cards group together in your hand and show a **Pair** or **Trio** badge.

## Fair play

Nothing is scripted. Every shuffle (the starting deck, the Shuffle card, the discard pile reshuffle) and every random pick (starting hands, who goes first, where a survived threat is hidden, stolen cards) uses the browser's cryptographic random generator.

The AI astronauts only use what a human player could know: their own hand, everyone's oxygen and card counts, and cards they've seen with their own Radar. They never look at your hand or the draw pile, and a Shuffle wipes their Radar memory. Ties between targets are broken at random, with no bias towards you.

## AI opponents

- **Vex** (aggressive) attacks the astronaut with the most oxygen.
- **Mara** (cautious) scans the deck and plays safe.
- **Kade** (wildcard) is unpredictable.

## Menu and settings

The menu (top-left button) has **Resume**, **New game**, an illustrated **How to play** guide with a card glossary, and **Settings**:

- **Theme:** Auto, Night or Day.
- **Rival speed:** Slow, Normal or Fast.
- **Pause after each rival:** waits for you to tap Continue between AI turns.
- **Card animations:** on or off.

- **Play offline:** shows offline status and an *Install app* button where the browser supports it.

Settings are saved in your browser.

## Hosting on GitHub Pages

## Play offline

The game is an installable web app (PWA). Open it once with a connection and a service worker saves everything on the device; after that it runs with no signal.

- **Phone (iPhone/iPad):** Safari → Share → *Add to Home Screen*.
- **Phone (Android) / desktop Chrome or Edge:** Menu → Settings → *Install app*, or the install icon in the address bar.

Offline play needs the GitHub Pages (https) version; it doesn't work from a local `file://` copy or inside the Claude preview.

## Hosting on GitHub Pages

Settings → Pages → Deploy from a branch → `main` / root.

| File | Purpose |
|---|---|
| `index.html` | The whole game |
| `sw.js` | Offline cache. Bump `VERSION` when you change files |
| `manifest.webmanifest` | App name, colours and icons for installing |
| `fonts/` | Sora and Plus Jakarta Sans (SIL Open Font License), bundled so the game needs no network |
| `icons/` | App icons (`icon-1024.png` is the full-size artwork) |
| `img/` | How-to-play screenshots |
