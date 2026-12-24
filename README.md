# Honu Break

A third-person surfing game in the browser. Pick a sea creature, a board and something to wear, then ride waves that each break their own way.

- **Ten riders:** sea turtle, dolphin, hammerhead, monk seal, octopus, crab, humpback, manta ray, porcupinefish and jellyfish
- **Make them yours:** eight colors each, a mix-your-own picker, finishes, and accessories you can recolor
- **Ten boards** that ride differently, in sixteen designs
- **Five kinds of wave**, from mellow rollers to reef barrels you can ride inside
- **Coins, XP and quests:** every run pays out. Spend coins in the shop on boards, accessories, finishes and designs. Levels are just for show

**Play:** download `honu-break.html` from the [latest release](https://github.com/bilbys/honu-break/releases) and open it in Chrome, Safari, Edge or Firefox. It is one file and works offline.

| Key | Action |
| --- | --- |
| A / D or left / right | Carve (left climbs the wave, right drops down) |
| S or down | Stall, to let the curl catch up and get barreled |
| Space | Pop and backflip; hold a direction for a barrel roll. Best timed at the lip |
| Enter | Paddle out |
| Esc | Back to the rider screen |
| F | Show frame rate and render resolution |

On a touch screen, buttons for carving, stalling and flipping appear while you surf.

Drop down the face for speed and carve back up to keep it. Stay ahead of the whitewater: it drains your balance.

**Graphics:** Settings has a slider from Battery saver to Ultra. The game also lowers its resolution by itself if the device can't keep up.

Progress is saved in the browser, on the device you play on.

## Development

The whole game is in `index.html`, which also runs directly (it loads Three.js from a CDN). To build the offline file:

```sh
npm install
npm run build   # writes dist/honu-break.html
```

Fonts: Lilita One and Patrick Hand, both under the SIL Open Font License 1.1.

This is an early alpha.
