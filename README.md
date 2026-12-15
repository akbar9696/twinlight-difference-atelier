# twinlight-difference-atelier

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/akbar9696/twinlight-difference-atelier/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/akbar9696/twinlight-difference-atelier/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Twinlight Difference Atelier** is a painterly spot-the-difference campaign:
two near-identical illustrated panels sit side by side, and every planted
difference you click — on either panel — earns a glowing numbered ring on
both. Six hand-painted procedural scenes raise the difficulty from 7 to 12
differences (57 in total), each in its own palette: Dawn Harbor, Greenhouse
Conservatory, Night Market Lanterns, Alpine Observatory, Desert Oasis
Caravan and Coral Reef Lagoon.

Differences are fair but not obvious: a lantern gone dark, a sign whose star
became a heart, a cat that shifted on its crate, a telescope tilted higher,
a treasure chest that opened. A huge "N LEFT" counter and found pips track
the hunt, the timer bar reddens under 30 seconds, wrong clicks cost 5
seconds and break your streak, and streaks multiply your score. Hints pulse
a shrinking ring over the right quadrant without ever marking the exact
spot, and the magnifier shows the same spot at 2× on both panels at once.
Finish a scene for up to three stars, unlock the next painting on the
campaign strip, and pick Casual, Atelier or Master difficulty on the menu.
All art is drawn in code on canvas and all sound is synthesized with
WebAudio — no assets, no network, plays fully offline. Progress, stars and
difficulty are saved in localStorage between visits.

## Run it

```sh
python3 -m http.server --directory game 8000   # then open http://localhost:8000
```

Or simply open `game/index.html` in a desktop browser. To produce the
make.fun hand-in (game, screenshots and dossier) locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/spot-out node main.ts
```

## Controls

- **Mouse / touch** — click a difference on either picture to mark it
- **Shift (hold) or L** — magnifier lens at 2× on both panels
- **H** — hint: pulses the quadrant hiding one difference
- **Arrow keys / WASD** — move the keyboard crosshair, **Tab** swaps panel,
  **Enter / Space** marks
- **P / Esc** — pause · **M** — sound on/off

---
<sub>Entered on [make.fun](https://make.fun/?ref=qwd7g3ag&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
