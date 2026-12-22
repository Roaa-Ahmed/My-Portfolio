## Adding a video or a design piece

Everything in the **Video** and **Design** sections is built from one file: `assets/js/data.js`.
Nothing else needs to change.

**A video clip**, drop the file in `assets/video/`, a poster frame in `assets/img/video/`,
then add an entry to `window.PORTFOLIO_VIDEOS`:

```js
{ src: "assets/video/my-clip.mp4", poster: "assets/img/video/my-clip.jpg",
  label: "Brand ad", title: "Brand, brand ad", meta: "15s · 2026" }
```

Poster frame from the clip itself:
`ffmpeg -ss 7 -i clip.mp4 -frames:v 1 -q:v 3 poster.jpg`

**A design piece**, drop the image in `assets/img/design/`, then add it to the right group in
`window.PORTFOLIO_DESIGN`. Groups are `Logos`, `Posters`, `Invitations` and `Print`.
```js
{ src: "assets/img/design/my-piece.jpg", title: "Client, what it is", meta: "Logo · wordmark",
  alt: "Short description for screen readers" }
```

Each group is one card on the page, showing the group name, how many pieces it holds and a cover
image (`cover` in the group object, or the first piece if you leave it out). Clicking the card opens
the whole set, and every piece in it opens full size from there.

To start a new group, copy one of the group objects and change `kind` and `cover`.

---

# Roaa Ahmed, portfolio site

A single-page portfolio: hero with portrait and intro, three tracks (web development, video ads,
graphic design), a live project grid, a video section, a design section, about and contact.

No build step, no frameworks, no dependencies. Plain HTML, CSS and JavaScript. Open `index.html`
in a browser and it works.

---

## 1. Run it

**Simplest:** double-click `index.html`.

**With a local server** (better, some browsers block things on `file://`):

```bash
# from inside this folder
python3 -m http.server 8000
# then open http://localhost:8000
```

or, with Node:

```bash
npx serve .
```

---

## 2. Deploy it

Any static host works. All of them are free for this.

**Vercel** (same place your other projects live)
1. Push this folder to a new GitHub repo, e.g. `portfolio`.
2. vercel.com → Add New → Project → import that repo.
3. Framework preset: **Other**. Build command: empty. Output directory: empty (root).
4. Deploy. You get `portfolio-xxxx.vercel.app`, and you can attach a custom domain later.

**Netlify:** drag the whole folder onto app.netlify.com/drop.

**GitHub Pages:** push the repo, then Settings → Pages → Source: *Deploy from a branch* →
`main` → `/ (root)`. The site appears at `https://Roaa-Ahmed.github.io/<repo-name>/`.

---

## 2b. Updating a site that is already live

Your live site builds from your GitHub repo, so a push is what updates it.

```bash
cd path/to/your-portfolio-repo          # the folder that holds index.html and assets/
find . -mindepth 1 -maxdepth 1 ! -name .git ! -name .gitignore -exec rm -rf {} +
unzip -o ~/Downloads/roaa-portfolio.zip -d .
git add -A
git commit -m "Redacted invitation previews, phone hero beside the portrait"
git push
```

`find ... rm` clears the old files first, so nothing stale is left behind. It keeps `.git`
and `.gitignore`. Vercel redeploys on the push; GitHub Pages takes a minute or two.

---

## 3. What is already filled in

| Item | Where it comes from |
| --- | --- |
| Name, three tracks, hero copy | written for you, edit freely |
| Portrait | `assets/img/portrait-cutout.png` (background removed, waist up). Original kept at `assets/img/portrait.jpg` |
| Six project cards | each links to the live site; screenshot + stack under each |
| LinkedIn | `linkedin.com/in/roaa-ahmed-229770315` (hero + contact) |
| GitHub | `github.com/Roaa-Ahmed` (hero + "More on GitHub" bar) |
| Email | `roaaahmedrabeai@gmail.com` (hero + contact) |
| Phone | `01122555050`, tap-to-call `+201122255050` |

---

## 4. What you still need to add

### a. Bio paragraph
Search `SLOT: BIO`. The two paragraphs in the About section are written for you from what is on the
page. Rewrite them in your own words before publishing, this is the part a recruiter reads.

### b. More clips and pieces
The video and design sections build themselves from `assets/js/data.js`. Adding a clip or a piece is
one entry in the right array; the section in `README` at the top (and the comments at the top of
`data.js`) show the exact shape. Nothing needs editing in `index.html`.

### c. Anything you want to change
All copy is plain text inside `index.html`, and every caption lives in `data.js`. Headlines, section
titles, the hero line, edit directly.

---

## 5. About the design

- **Palette:** warm near-black `#0b0908`, ivory type `#f4ede1`, champagne gold `#d9ae72`.
  Taken from your own photo (black outfit, gold letterforms), so the portrait sits inside the
  colour scheme instead of fighting it. The gold is used only on accents: italic words in
  headlines, links, arrows, the marquee band, the small labels.
- **Type:** Instrument Serif for headlines, Inter Tight for everything else. Both load from Google Fonts.
- **Motion:** headline rise on load, sections fade up as you scroll, cards lift on hover,
  a slow marquee band, a gentle parallax on the portrait. Everything stops if the visitor's
  system asks for reduced motion.
- **The portrait:** background removed, cropped waist-up, with a soft gold glow behind her and a
  fade at the bottom so she sits in the page rather than on top of it. If you ever want the
  original photo back instead, swap the `<img src>` in the hero to `assets/img/portrait.jpg` and
  add `class="framed"`, or just replace the file.

---

## 6. Adding an Arabic version later

The CSS is written with logical properties (`padding-inline`, `inset-inline-start`), so it mirrors
automatically. To add Arabic:

1. Copy `index.html` to `index-ar.html`, change `<html lang="en">` to `<html lang="ar" dir="rtl">`.
2. Translate the text inside that file (all of it lives in the HTML).
3. Add a link between the two in the nav.

That is the whole job, no CSS changes needed.

---

## 7. Files

```
index.html                     the page
assets/css/styles.css          all styling
assets/js/main.js              scroll reveals, sticky nav, parallax, year
assets/img/portrait-cutout.png portrait used in the hero (transparent)
assets/img/portrait.jpg        original photo
assets/img/projects/*.jpg      project screenshots
assets/img/favicon.svg         the "RA" tab icon
```

---

## 8. Notes on the projects

Every card opens the real deployment and the stack line comes from the repository itself.
Two repos are **not** on the page: `pump` has no live deploy, and `Restaurant-menu`'s original
Vercel URL (`restaurant-menu-snowy-nine`) returns a 404, the card uses your newer
`restaurant-menu-samra-website` URL instead. If you redeploy `pump`, add it to the grid.
