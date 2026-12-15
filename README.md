# BG27 Last Chance: Lost in Space

A fast survival card game you play in the browser: you against three AI astronauts aboard a damaged spaceship. Don't run out of oxygen.

**Play:** open `index.html` in any modern browser. No build step, no install.

## The story

Four astronauts are trapped aboard a damaged spaceship. Each astronaut starts with three oxygen tanks. The last astronaut with oxygen wins.

## Rules

1. Four players, each starting with three oxygen tanks and five safe cards.
2. On your turn, play as many action cards as you like, or none.
3. Then draw one card. Drawing ends your turn (Rocket Boost and Alien Invasion end it without drawing).
4. If you draw an Oxygen Leak or Asteroid, it happens immediately.
5. Play passes to the next player.
6. Lose all your oxygen tanks and you're out.
7. The last player remaining wins.

Shield cards are played immediately to prevent losing an oxygen tank. Players cannot hold more than three oxygen tanks. When the draw pile runs out, the discards are shuffled into a new one.

## The deck (90 cards)

| Card | Qty | Effect |
|---|---|---|
| Oxygen Leak | 10 | Lose 1 oxygen tank (when drawn). |
| Asteroid | 4 | Everyone loses 1 oxygen tank, including you (when drawn). |
| Shield | 10 | Block an oxygen leak or attack (asked automatically). |
| Oxygen Tank | 6 | Gain 1 oxygen tank (max 3). |
| Alien Attack | 6 | Choose someone to lose 1 oxygen tank. |
| Radar | 5 | Look at the next 3 cards. |
| Shuffle | 5 | Shuffle the draw pile. |
| Space Thief | 6 | Steal a random card from another player. |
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
