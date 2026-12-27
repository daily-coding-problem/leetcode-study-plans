# Banner source

`build.js` runs the tests of every Binary Search solution, then draws `../banner.png` and `../banner.gif` from them. It stops if a solution fails, has no test, or does not fit the picture.

It needs Node.js, [uv](https://docs.astral.sh/uv/), [FFmpeg](https://ffmpeg.org/) and Google Chrome. To use another Chromium browser, set `CHROME` to its executable.

```bash
cd brand/source
npm ci
npm run build
```

The logo is `../logo.svg`. `assets/` holds the organization's avatar and the Geist Mono and Libre Franklin fonts, licensed under `assets/OFL.txt` and `assets/LibreFranklin-OFL.txt`.
