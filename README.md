# Achchi & Seeeee — A Letter Across the Distance

A vintage, romantic, scroll-driven love letter experience, built for the two of you.

## How to open it
Just open `index.html` in any modern browser (Chrome, Safari, Firefox, Edge). No installation needed.

If photos or music don't load, it's usually because the browser is blocking local file access — see "Running locally" below.

## How to customize

### 1. The letter text, names, and start date
Open `js/config.js`. Everything is in one place:
- `names` — your names
- `startDate` — used for the "days together" counter (format: `YYYY-MM-DD`)
- `letterLines` — each line becomes one handwritten line in the letter. Add, remove, or edit freely.
- `memories` — your timeline entries (see below)

### 2. Adding your real photos
1. Put your image files inside `assets/photos/` (e.g. `assets/photos/us-1.jpg`).
2. In `js/config.js`, find the `memories` array and set `photo: "assets/photos/us-1.jpg"` for each entry.
3. Leave `photo: null` for any memory you don't have a picture for yet — it'll show a soft placeholder heart instead.

You can add as many timeline entries as you want — just copy the `{ date, title, desc, photo, caption }` block.

### 3. Adding your music
The song "Every Breath You Take" isn't included (copyrighted audio can't be bundled). To add it:
1. Get an audio file of the song you want (mp3 works best) — from a source you have rights to use.
2. Rename it to `every-breath-you-take.mp3` and place it in `assets/audio/`.
   - Or: keep your own filename and update the `<source src="...">` line inside `index.html` (search for `bgMusic`).
3. Reload the page — the music note icon (top right) will let you toggle it on/off.

Browsers block audio from autoplaying with sound until the visitor interacts with the page — this is normal. The music will start the moment the mailbox is tapped.

### 4. Running locally (if photos/music don't show up)
Some browsers restrict local file access when you just double-click `index.html`. If that happens, run a tiny local server instead:

```
# From inside the love-letter folder:
python3 -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

## The 8 parts, in order
1. **Mailbox** — tap to open
2. **Pull the letter** — drag the envelope free
3. **Wax seal** — press and hold to break it
4. **Envelope opens** — tap to unfold in 3D
5. **Letter unfolds**
6. **Handwriting animation** — the letter writes itself; tap "show full letter" to skip
7. **Photos, timeline, memories** — scroll through your story
8. **Finale** — fireflies, hearts, and a button that triggers confetti and the final message

## File structure
```
love-letter/
├── index.html          ← the whole page structure
├── css/main.css        ← all styling
├── js/
│   ├── config.js       ← ← YOUR CONTENT GOES HERE
│   ├── audio.js
│   ├── mailbox.js
│   ├── pull.js
│   ├── seal.js
│   ├── envelope3d.js
│   ├── letter.js
│   ├── memories.js
│   ├── finale.js
│   └── main.js
└── assets/
    ├── photos/          ← put your images here
    └── audio/           ← put your music file here
```

Made with care, for Achchi & Seeeee. 🤍
