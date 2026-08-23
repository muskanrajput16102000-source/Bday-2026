# Shourya / 25

25 chapters. One story. Made by Muskan.

A private interactive website for Shourya's 25th birthday — from India to London. This is a static site: no build step, no backend, nothing to install. Open `index.html` in a browser and it works. It's also ready to publish for free with GitHub Pages.

---

## 1. Adding photos

There are two photo systems in this site, both filename-based and both fail gracefully — if a file isn't there yet, the site shows an elegant "YOUR PHOTO HERE" placeholder instead of a broken image.

**Childhood, family, and mum photos** (used in Chapter 03 — *Before I Knew You*) live in their own folders:

```
assets/photos/childhood/childhood-01.jpg  (up to childhood-05.jpg)
assets/photos/family/family-01.jpg        (up to family-03.jpg)
assets/photos/mum/mum-01.jpg              (up to mum-04.jpg)
```

These filenames are configured at the very top of `script.js`, inside the `MEDIA` object. Add or remove entries from the `MEDIA.childhood`, `MEDIA.family`, and `MEDIA.mum` arrays to match how many photos you actually have.

**Relationship photos** (used throughout the timeline, memories, freeze-frame, and vault) live in:

```
assets/photos/us/us-01.jpg, us-02.jpg, ...
```

These are referenced individually, per section, inside `SHOURYA_DATA` — search `script.js` for the field you want (e.g. a specific timeline milestone or memory card) and set its `photo` value to the matching filename.

Recommended: JPGs, roughly 1600px on the long edge, kept under ~500KB each so the site stays fast.

## 2. Adding music

**Background music** (the tiny player in the bottom-left corner, active across the whole site) goes at:

```
assets/music/birthday-song.mp3
```

**The Soundtrack chapter** (Chapter 17) is a separate, interactive six-song player. Add your files at:

```
assets/music/song-01.mp3   The Beginning
assets/music/song-02.mp3   The Late-Night Song
assets/music/song-03.mp3   The Miss-You Song
assets/music/song-04.mp3   The Happy Song
assets/music/song-05.mp3   The London Song
assets/music/song-06.mp3   This Is So Us
```

Each has its own play/pause, seek bar, timestamp, and volume control, and starting one automatically stops any other that's playing (including the background music). Set the real title, artist, and description for each in `MEDIA.music` at the top of `script.js`. A missing file just shows "Add song-0X.mp3 to hear this one" instead of a broken player.

None of the music autoplays before he interacts with the page, in line with how browsers handle audio.

## 3. Customizing all the text

Open `script.js`. Two objects sit at the top:

- **`MEDIA`** — every photo and song filename, grouped by type.
- **`SHOURYA_DATA`** — everything else: the timeline, memories, inside jokes, the 25 things, distance counters, wishes, the vault, the letter, and more, all clearly labelled by chapter.

You do not need to touch anything below the line that says:

```
END OF CUSTOMIZATION ZONE
```

A few specific ones worth knowing about:

- **`twentyFiveThings`** — must stay at exactly 25 entries for Chapter 13 to feel right.
- **`letter.paragraphs`** — the birthday letter in Chapter 25. This one's already written exactly as intended; if you do touch it, keep the wording, emojis, and Hindi-English exactly as they are — that's the point of that chapter.
- **`vaultContent`** — supports plain text, a photo, a link, and (commented out, ready to enable) a video or a voice note.
- **`mumBlessing`** and the **`before`** object — the two quiet, respectful sections about his mum and childhood. Keep the tone warm rather than solemn; the design already keeps these slow and uncluttered on purpose.

## 4. Customizing the vault

The vault (Chapter 24) is locked behind a password, set in `script.js`:

```js
vaultPassword: "london25",
```

Not case-sensitive. Change it to whatever you like, and give him the hint however you want — the on-page hint text is set by `vaultHint` in the same file. Add what's inside by editing `vaultContent`.

## 5. Deploying to GitHub Pages

1. Create a new repository on GitHub.
2. Upload every file and folder here (`index.html`, `style.css`, `script.js`, `README.md`, and the whole `assets/` folder) keeping the same structure.
3. Go to **Settings → Pages**.
4. Under "Build and deployment," choose **Deploy from a branch**.
5. Choose the `main` branch and the `/ (root)` folder, then save.
6. GitHub gives you a live link, usually `https://your-username.github.io/repository-name/`, within a minute or two.
7. Send it to him on the 23rd.

---

## How the 25 chapters are numbered

Chapter 01 is the invitation screen — the "FOR SHOURYA" / "23.08.2001" / "25" sequence before he clicks Enter. It isn't part of the scrolling site, so it doesn't appear in the chapter navigation, but it's still counted as the first chapter of the story. Chapters 02 through 25 are the scrolling site itself, ending with the letter and its closing sequence together as one chapter — there's no 26th chapter, and no separate "final scene" to navigate to. It simply continues after the letter, into the dark, and stays there.

## A few notes

- Still plain HTML, CSS, and vanilla JavaScript — no frameworks, no build tools, no API keys.
- Respects `prefers-reduced-motion`, works with keyboard navigation, and is designed mobile-first for an iPhone screen.
- Four small hidden easter eggs are scattered through the site (a name to click, a tiny star, an idle moment, a hidden "25"). Their reveal text is editable under `easterEggs` in `script.js`.
- If something looks broken after an edit, the most common cause is a missing comma or quotation mark in `script.js` — check that the line you edited still ends the way the original did.

Happy birthday, Shourya.
