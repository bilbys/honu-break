# Honu Break

A third-person surfing game in the browser. Ride the wave as a sea turtle (*honu* in Hawaiian), dodge the spiked buoys and flip off the lip.

**Play:** download `honu-break.html` from the [latest release](https://github.com/bilbys/honu-break/releases) and open it in Chrome, Safari, Edge or Firefox. It is one file and works offline.

| Key | Action |
| --- | --- |
| A / D or arrow keys | Steer (left climbs the wave, right drops down) |
| Space | Jump and backflip; hold a direction for a barrel roll |
| Enter | Start / retry |
| F | Show frame rate and render resolution |

The game lowers its resolution automatically if the computer can't keep up.

## Development

The whole game is in `index.html`, which also runs directly (it loads Three.js from a CDN). To build the offline file:

```sh
npm install
npm run build   # writes dist/honu-break.html
```

This is an early alpha.
