# बोलो कहानी (Bolo Kahani)

Hindi speech-story game for small kids. She talks, taps and blows into the mic to move a story along.

Static site, no build step. Open `index.html` over https (the mic needs a secure origin).

- `index.html` — markup and styles
- `app.js` — engine: sound, narrator, microphone, scene toolkit, story building blocks
- `chapters/*.js` — one file per story (art + script). Add a chapter by adding a file, a script tag, and its id in `renderHome()` in `run.js`
- `run.js` — chapter runner, home screen, grown-ups sheet
- `audio/` — every spoken line, pre-rendered with a Hindi neural voice (Piper, hi_IN-priyamvada); `manifest.json` maps line → file
- `img/` — illustrated sprites and backgrounds
- `fonts/` — Baloo 2 (OFL)

Build number: `const BUILD` at the top of `app.js`.
