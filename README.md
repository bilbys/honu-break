# Honu Break

A third-person surfing game in the browser. Pick a sea creature, a board and something to wear, then ride waves that each break their own way.

- **Ten riders:** sea turtle, dolphin, hammerhead, monk seal, octopus, crab, humpback, manta ray, porcupinefish and jellyfish
- **Make them yours:** eight colors each, a mix-your-own picker, finishes, and accessories you can recolor
- **Ten boards** that ride differently, in sixteen designs
- **Eight kinds of wave**, from mellow rollers to huge square barrels you can ride inside. No two are the same size
- **Tricks by hand:** front flips, backflips and barrel rolls, mixed together. Nothing levels you out, so land with the bottom of the board down or you crash
- **Reef Rumble:** a first, basic version of a roguelike mode. Fight off sets of urchins, barracudas and squid, and pick an upgrade or a new weapon after each one
- **Music and sound:** four surfing tunes, plus one each for the menu and Reef Rumble. All of it is made in code, with no audio files
- **Coins in the barrel:** coins only float inside barrels, and you keep what you catch. Spend them in the shop on boards, accessories, finishes, designs and longer-lasting power-ups
- **Six power-ups:** speed, a bubble shield, a coin magnet, bigger air, double points and full balance
- **Mines and animals:** classic, chained and drifting mines, plus sharks, barracudas, jellyfish and a squid that each attack in their own way
- **XP and quests:** your score turns into XP, and quests pay extra. Levels are just for show

**Play:** download `honu-break.html` from the [latest release](https://github.com/bilbys/honu-break/releases) and open it in Chrome, Safari, Edge or Firefox. It is one file and works offline.

| Key | Action |
| --- | --- |
| A / D or left / right | Carve, or turn all the way around. In the air: barrel rolls |
| W / S or up / down | In the air: front flip, backflip. They do nothing on the water |
| Space | Jump, best timed at the lip. Hold to backflip |
| Enter | Paddle out |
| Esc | Back to the rider screen |
| M | Sound on or off |
| F | Show frame rate and render resolution |

On a touch screen, buttons appear while you play.

Drop down the face for speed and carve back up to keep it. To get barreled, be on the face when the lip throws over you: riding into the falling lip or the broken part of the wave is an instant wipeout.

**Graphics:** Settings has a slider from Battery saver to Ultra. The game also lowers its resolution by itself if the device can't keep up.

Progress is saved in the browser, on the device you play on.

## Reef Rumble

| Key | Action |
| --- | --- |
| A / D | Steer |
| W / S | Faster / slower |
| Space or mouse button | Hold to attack |
| Q / E | Swap weapon |
| 1 / 2 / 3 | Pick an upgrade |

You have three hearts. The ring of buoys marks the edge of the arena, and a red arrow points to enemies you can't see.

## Development

The whole game is in `index.html`, which also runs directly (it loads Three.js from a CDN). To build the offline file:

```sh
npm install
npm run build   # writes dist/honu-break.html
```

Fonts: Lilita One and Patrick Hand, both under the SIL Open Font License 1.1.

This is an early alpha.
