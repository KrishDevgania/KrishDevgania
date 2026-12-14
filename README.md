# Krish Devgania | Trident Solutions — Engineering Portfolio

Static site for GitHub Pages. No build step: plain HTML, one shared stylesheet, one small script.

```
index.html                 home page (projects, teams, skills, contact)
projects/*.html            one write-up page per project
assets/style.css           all styling (colour-field design)
assets/site.js             gear drawing, rocket cutaway, reveal animations, photo slots
assets/img/                drop project photos here (see below)
assets/Krish_Devgania_Resume.pdf   resume linked from every page
```

## Publish on GitHub Pages (about 10 minutes)

1. Create a free account at github.com. Your username becomes your web address.
2. Click **New repository**. Name it exactly `<your-username>.github.io`, set it to **Public**, and create it.
3. Click **uploading an existing file**, drag in everything inside this folder (keep the `projects` and `assets` folders), and click **Commit changes**.
4. Go to **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, branch **main**, folder **/(root)**, then **Save**.
5. After a minute or two your site is live at `https://<your-username>.github.io`.
6. Put that URL in the portfolio line at the top of your resume, then replace `assets/Krish_Devgania_Resume.pdf` with the updated PDF.

## Adding photos

Every project page has photo slots. Each empty slot shows the exact file name it is waiting for, e.g.
`assets/img/camaro-1.jpg`. Save a photo with that name in `assets/img/` and upload it; the slot fills in
automatically. No HTML editing needed. Use `.jpg`, landscape (4:3) works best, and keep each under ~1 MB.

| Page | Slots |
|---|---|
| P320 CAD assembly | `p320-1.jpg` parts laid out, `p320-2.jpg` slide model, `p320-3.jpg` GD&T drawing |
| ME 1001 coursework | `me1001-1.jpg` engine assembly, `me1001-2.jpg` GD&T drawing, `me1001-3.jpg` VBA UserForm |
| Airsoft M4 | `airsoft-1.jpg` gearbox open, `airsoft-2.jpg` shimmed gears, `airsoft-3.jpg` VFC upgrades |
| Camaro SS | `camaro-1.jpg` damaged parts, `camaro-2.jpg` new parts installed, `camaro-3.jpg` brakes |
| RC vehicles | `rc-vehicles-1.jpg` fleet, `rc-vehicles-2.jpg` re-soldered ESC, `rc-vehicles-3.jpg` kit build |
| Woodworking | `woodworking-1.jpg` finished pen, `woodworking-2.jpg` on the lathe, `woodworking-3.jpg` custom order |

## Editing text

Open any `.html` file in GitHub (pencil icon), change the words, and commit. Colours, fonts and layout all
live in `assets/style.css`.

## Icons and link preview
`assets/og.png` (1200x630 link preview), `assets/apple-touch-icon.png` and `assets/favicon-32.png` were drawn in the browser and committed straight to GitHub, so they are only in the repo, not in this zip.

## Updating CSS or JS
Pages load `style.css?v=3` and `site.js?v=3`. After changing either file, bump the number in every page so visitors get the new version right away.
