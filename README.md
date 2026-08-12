# Search Fund Coalition — 9-concept review build

Open **`index.html`** by double-clicking it. No server, no build step, no npm.

Three themes × three variants. Switch with the dark bar at the top, or the keyboard:

| Key | Theme | | Key | Variant |
|---|---|---|---|---|
| `1` | Honeycomb | | `Q` | first |
| `2` | Field Notes | | `W` | second |
| `3` | Coalition | | `E` | third |

Switching is instant and resets scroll to top. The last combination you looked at
is remembered between sessions.

| | 1 | 2 | 3 |
|---|---|---|---|
| **A · Honeycomb** | The Wall | Split Cell | Single Cell |
| **B · Field Notes** | Cover Story | The Letter | Pinboard |
| **C · Coalition** | Warm Classic | Photo-Led | Editorial Conversion |

All nine are complete pages, hero to footer.

## Inline sub-toggles

Small grey controls sit next to the section they govern. Nine forks are exposed:

`Hex field` dense / sparse / large-cell · `Section` light / dark ·
`Mosaic` tight grid / scattered drift / single row · `Caption` event / name slots / none ·
`Testimonials` pinned clippings / columns / one long quote · `Stats` hex row / oversized / ruled list ·
`Diagram` linear spine / radial · `Badge` solid plate / engraved outline · `Ticker` hex cells / bare marks

Each design **opens with its intended treatment**. Once you change an option it
sticks as you move between designs, so you're comparing like with like. The
`Hex field` toggle only appears where a design actually has one.

## Two things I decided, that you should overrule if you disagree

**No names on the member faces.** The mosaic faces are real people cropped out of
your group photograph. Attaching invented names and job titles to real faces
seemed worse than leaving them off, so the default caption is the event they were
photographed at, and a margin aside says so plainly — which reads more honest
than a wall of fake bylines. The `Caption → Name slots` toggle shows the layout
with name/role slots in place, ready for real ones.

**Testimonials are attributed by context, not by name** — "Searcher, month 19",
"Operator, acquired 2023". The quotes are written to your tone brief, not
transcribed from real members, so they need replacing with real ones before this
goes anywhere near production. The page makes a virtue of the anonymity
("searchers under LOI can't put their name next to a deal"), which is true and
also gives you an out if members won't go on record.

Real names appear where I actually have them: **Sarah Andrews** (Live Oak Bank),
**Jared Johnson** (First Internet Bank), **Ross McClellan** (Rapid Business Plans),
and the 20 partner logos.

## Assets

Everything in `assets/` is generated from `SFcoal_assets/` by the scripts in
`tools/`. Re-run any of them to re-cut.

```
python3 tools/crop_faces.py --debug   # 27 face tiles + contact sheet + box overlay
python3 tools/prep_assets.py          # downsample photos, normalise logos
python3 tools/cutout.py --preview     # background-removed figure for B1
```

- **`tools/crop_faces.py`** — YuNet detects 32 faces in `POST 3.jpg`; 5 are dropped
  as blurry or half-occluded, leaving 27 tiles. Tune with `EXCLUDE`,
  `OVERRIDES` (per-face `scale`/`dx`/`dy`), `CROP_SCALE` and `CENTER_Y_LIFT` at
  the top of the file. Indices refer to `tools/out/contact-sheet.jpg`.
- **`tools/prep_assets.py`** — 4MB originals become 1800px and 900px web JPEGs;
  logos are trimmed of padding and fitted to a common canvas so they sit evenly
  in the ticker hexagons.
- **`tools/cutout.py`** — GrabCut + feathered alpha, cropped to the torso with a
  soft fade. `RECT` picks which figure.

Total shipped weight: `index.html` 113KB, `assets/` 3.4MB.

## Verification (dev-only — the page itself has no dependencies)

`npm i` then:

```
node tools/shots.mjs              # screenshot all nine, hero + full page
node tools/shots.mjs --mobile     # 390×844
node tools/sections.mjs a1 "#how" # screenshot one section of one design
node tools/toggles.mjs            # click every sub-toggle, assert it changes something
node tools/reduced.mjs            # prefers-reduced-motion: nothing stays hidden
```

Current state: no console errors, no failed requests, no horizontal overflow on
desktop or mobile, 195 toggle clicks clean.

## Notes on the build

- Reactive hex field is canvas, capped at 420 cells, one shared `requestAnimationFrame`
  loop, paused by `IntersectionObserver` when off-screen. Tiles spring toward the
  cursor with a smoothstep falloff and sway on their own when idle. Shadows are
  drawn as offset hexagons rather than `shadowBlur`, which is what keeps it at 60fps.
- Hexagon depth elsewhere uses `filter: drop-shadow()` on a wrapper, because
  `clip-path` kills `box-shadow`.
- Palette is strictly the four brand colours; every neutral is a mix of black,
  white and olive. Green appears roughly once per screen, never on a headline.
- Fonts are system-only (Didot / Iowan Old Style / Helvetica Neue / SF Mono), so
  the file works offline. Substitute real webfonts before production.
- `tools/yunet.onnx` (227KB) is the face-detection model; keep it if you want to
  re-cut faces.

## Not built (deliberately)

The nav links are inert apart from in-page anchors, and the email fields don't
submit anywhere. This is a look-and-feel review tool, not a site.
