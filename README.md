# Jelajah Nusantara Kembar — Twin Archipelago Expedition: 12 Scenes, 144 Differences

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/ahh955/Spot-difference-dec16/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/ahh955/Spot-difference-dec16/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

A complete spot-the-difference expedition game for the make.fun bounty
"Make the best spot-the-difference game". Original code, art, sounds and
names; no network, no build step — open `game/index.html` in a browser.

**12 hand-painted Indonesian scenes, 144 differences to find** — 12
differences hide in each pair of twin pictures, and finishing a scene
earns one of **12 expedition journal stamps**:

1. Kawah Ijen Crater Lake (East Java)
2. Borobudur at Dawn (Central Java)
3. Bali Rice Terraces (Bali)
4. Komodo Island (East Nusa Tenggara)
5. Raja Ampat Lagoon (West Papua)
6. Yogyakarta Palace Street (Yogyakarta)
7. Bandung Flower Market (West Java)
8. Makassar Phinisi Harbour (South Sulawesi)
9. Lake Toba (North Sumatra)
10. Bromo Sea of Sand (East Java)
11. Jakarta Old Town (Jakarta)
12. Papua Rainforest River (Papua)

Every scene is painted twice, side by side, from one procedural canvas
painting — sky, sun, mist, mountain ridges, landmark, water or ground
with reflections, and a planted foreground — then 12 details quietly
change on Twin B: colours swap, objects vanish or appear, signs change
their number, animals turn around. One difference per scene is the
**★ golden difference**, marked with a soft golden glint and worth a
+500 bonus.

## How to play

Click (or tap) a difference on **either** twin — a glowing numbered ring
marks it on **both** pictures. Find all 12 before the 4:00 scene timer
runs out. A wrong click costs 10 seconds and one of your 5 lives.
Collect all 12 journal stamps (144/144) to complete the expedition.

## Systems (all visible on screen)

- Scene name, region, **Scene X/12** and difficulty stars (★☆☆☆☆–★★★★★)
- **Found X/12** this scene and **Total X/144** counters, plus a big
  "LEFT" badge between the twins and 12 numbered found-pips
- 4:00 timer, score, streak counter with ×1–×5 score multiplier
- 5 lives (♥♥♥♥♥) and a mistakes counter
- 3 hints per scene — a pulsing ring circles an unfound difference
- Zoom lens ×2.2 that follows the pointer over either twin
- Expedition journal strip: 12 stamp slots with per-scene stars,
  total stars /36 and best streak; tap a stamp to travel
- Scene map overlay listing all 12 scenes with region, difficulty,
  found count and stamp state
- Scene-complete stamp card with stars and time/lives/hints bonus,
  campaign-complete trophy screen, pause, restart, game-over retry
- Keyboard play: arrow-key reticle + Enter, H hint, Z zoom, M map,
  P pause, R restart; synthesized WebAudio sounds, no audio files

## Layout

- `game/index.html` + `game/src/util.js`, `scenes.js`, `main.js` —
  classic scripts, file:// safe, zero network requests.
- `main.ts` — hands the game in: copies `game/` and `screenshots/` to
  the output directory and writes `dossier.json` with the vendored kit.
- `vendor/makefun-game.ts` — kit library, copied unchanged.
- `screenshots/` — 4 screenshots at 1280×800 (cover scene, mid-scene,
  zoom lens, journal stamp card).
