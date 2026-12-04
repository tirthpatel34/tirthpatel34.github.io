# Personal website

A plain HTML/CSS/JS academic site. There's no build step and no Jekyll, so it runs on GitHub Pages as-is.

## Files

| File | What it is |
|---|---|
| `index.html` | All the content: about, news, education, research, projects, publications, contact |
| `assets/css/style.css` | Styles, font pairings (`data-font`) and color palettes (`data-palette`) |
| `assets/js/main.js` | Dark mode, theme lab, mobile menu, active nav link |
| `assets/img/profile.svg` | Placeholder photo. Replace it with `profile.jpg` and update the `<img src>` |
| `assets/cv.pdf` | Add your CV here. The nav and hero both link to it |

Search `index.html` for `Your Name`, `TODO` and `#"` to find every placeholder.

## Trying fonts and colors

Click the round **Aa** button in the bottom-right corner to switch between:

- **Fonts:** Classic (Garamond + Source Sans), Modern (Inter), Editorial (Fraunces + Lora), Technical (IBM Plex Mono + Sans), Grotesk (Space Grotesk)
- **Palettes:** Ink, Crimson, Forest, Plum, Sand, Mono. Each one has a dark version (◐ button in the nav).

Once you've picked one:
1. Set it on the `<html>` tag, e.g. `<html lang="en" data-palette="forest" data-font="editorial">`
2. Delete the `<aside class="theme-lab">` block at the bottom of `index.html`

To add your own palette, copy one of the `[data-palette="..."]` lines in `style.css` (light and dark) and change the hex values.

## Run locally

```bash
python3 -m http.server 8765
```

Then open http://localhost:8765

## Publish on GitHub Pages

1. On GitHub, create a repo named **`<your-username>.github.io`**.
2. Push this folder:
   ```bash
   git add .
   git commit -m "Initial site"
   git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
   git push -u origin main
   ```
3. In the repo, go to **Settings → Pages**. Under **Source** choose *Deploy from a branch*, then pick **main** and **/ (root)**.
4. Your site will be live at `https://<your-username>.github.io` within a minute or two.
