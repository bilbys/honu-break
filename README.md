# Honu Break

A third-person surfing game in the browser. Pick a sea creature, a board and something to wear, then ride waves that each break their own way.

- **Six riders:** sea turtle, dolphin, hammerhead, monk seal, octopus and crab, with colors and accessories
- **Six boards** that ride differently, in six designs
- **Five kinds of wave**, from mellow rollers to reef barrels you can ride inside

**Play:** download `honu-break.html` from the [latest release](https://github.com/bilbys/honu-break/releases) and open it in Chrome, Safari, Edge or Firefox. It is one file and works offline.

| Key | Action |
| --- | --- |
| A / D or left / right | Carve (left climbs the wave, right drops down) |
| S or down | Stall, to let the curl catch up and get barreled |
| Space | Pop and backflip; hold a direction for a barrel roll. Best timed at the lip |
| Enter | Paddle out |
| Esc | Back to the rider screen |
| F | Show frame rate and render resolution |

Drop down the face for speed and carve back up to keep it. Stay ahead of the whitewater: it drains your balance.

The game lowers its resolution automatically if the computer can't keep up.

## Development

The whole game is in `index.html`, which also runs directly (it loads Three.js from a CDN). To build the offline file:

```sh
npm install
npm run build   # writes dist/honu-break.html
```

Fonts: Lilita One and Patrick Hand, both under the SIL Open Font License 1.1.

This is an early alpha.
