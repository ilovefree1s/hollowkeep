# Hollowkeep

**Version V.025** (set in `src/index.src.html`, goes up by one with every update)

A dark medieval RPG that runs in the browser, on a phone or a computer. Walk a pixel art world, see monsters
before you fight them, and let a d20 decide everything: every attack, lock, sneak and search.

**Play it:** https://claude.ai/artifact/EFts23XdkWC5F7B2rjmhBt

No installs and no build tools needed. Open `index.html` in a browser.

## What's in the game

- **Eleven areas:** the Ashen Plains, the South Road, Emberfall and its chapel, the Drowned Fen, the Broken Pass, Cinderwick, the Last Candle Inn, the Hanging Wood, the crypt, and the Butcher's Hole with the first boss, Gorran.
- **Fourteen quests** with clues to find in any order, and an ending you choose.
- **Turn-based fights** with moves, HP and MP. New moves come from leveling up, trainers and bosses.
- **Dice trinkets:** pebbles, Bone Dice, coins and Hex Dolls can fix a bad roll, one for each roll, and then they are gone. Buy or find them.
- **Builds:** 2 stat points and 1 skill point per hero every level, three skill paths for each hero, and four moves to pick for each fight.
- **A party of heroes:** a Knight, a Thief, and a Blood Wizard or Witch. One fights at a time and you swap mid-fight.
- **Gear with trade-offs**, and charms that change how your dice behave.

## Folders

| Folder | What it holds |
| --- | --- |
| `index.html` | The finished game. **Built from `src/`, so don't edit it by hand.** |
| `src/index.src.html` | The game's real source: page, styles and code in one file |
| `src/masks/` | Where you can walk on each map (128 x 192 squares, stored as hex) |
| `img/` | The sprites, maps and backgrounds the game loads |
| `icons/`, `manifest.webmanifest` | The home-screen icon (the knight with the name) and app settings for Add to Home screen |
| `music/` | The looping songs, built from `art/originals/suno/` with `tools/music/loop.py` |
| `tools/` | Scripts that cut raw art into sprites and record the music |
| `art/originals/` | Full-size art as it was generated |
| `art/requests/` | The art requests written for Codex, in order |
| `archive/card-game/` | The first version of Hollowkeep, a card battler. Still playable. |

## Changing the game

1. Edit `src/index.src.html`.
2. Run `python3 src/build.py` to rebuild `index.html`.
3. Open `index.html` and play.

Everything lives in a few lists near the top of the script: `GEAR`, `MOVES`, `CLS` (heroes), `KINDS` (monsters),
`SPAWN` (where monsters stand), `THINGS` (what you can interact with) and `MAPS` (lighting and layers).

## Adding art

```
pip install pillow numpy opencv-python-headless
python3 tools/cut_sprites.py walk  art/originals/codex/walk_mummy.png img/walk_mummy.webp
python3 tools/cut_sprites.py poses art/originals/codex/thief_m_poses.png img/thief_m
```

- **Walking sheets:** 4 rows (down, left, right, up) of 4 frames, transparent background.
- **Pose sheets:** one row of 5 (ready, wind-up, strike, defend, hit), transparent background.
- **Maps:** 1024 x 1536. **Battle backgrounds:** 3:2.

## Next up

- [ ] The Red Waste: a desert region with scorpions, mummies, dust wraiths and a sand drake
- [ ] Akhet the Undying and his tomb
- [ ] The Black Jungle, the Wreck Sea and the North Pole

Saves are kept in each player's own browser. The art was generated with ChatGPT and Codex, the music with Suno, and the code was written with Claude.
