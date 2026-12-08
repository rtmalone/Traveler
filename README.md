# Traveler

A road-trip spotting game for kids, based on a plastic travel game my family had: a 5×5 tray of
cubes, each with an **X** on one side and pictures of things you might see from the car on the others.
Roll the cubes, then cover pictures as you spot them. Five in a row wins — and X squares are free.

## How to play

1. Pick a **difficulty** and a **goal**, then tap **Roll the cubes!**
2. Tap a picture when you see it out the window (tap again to undo).
3. ✕ squares are free and count toward your line.
4. Win with **5 in a Row** (across, down, or diagonal) or go for a **Blackout** (whole board).

| Level  | Pictures come from                           | Free X squares  |
| ------ | -------------------------------------------- | --------------- |
| Easy   | Common sights (cars, trees, stop signs…)     | ~1 in 5, max 7  |
| Medium | ~1/3 common, ~2/3 uncommon (horses, trains…) | ~1 in 6, max 5  |
| Hard   | Mostly rare finds (deer, rainbows, castles…) | ~1 in 10, max 3 |

Every board is freshly randomized, with no picture repeated. The catalogue (121 items across three
tiers) lives in `src/game/items.ts` — add more by appending a line to the right tier.

## Running it

It's an installable web app (PWA) that works offline once loaded — handy when the car loses signal.
On a phone, open it in the browser and use **Add to Home Screen**.

```sh
npm install
npm run dev      # local dev server
npm test         # game-logic tests
npm run build    # production build in dist/ (static files; host anywhere)
```
