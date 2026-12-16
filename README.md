# aryan-seongjae.github.io

Portfolio site for Aryan Jain, published with GitHub Pages at https://aryan-seongjae.github.io.

Plain HTML, CSS and JavaScript. No build step, no frameworks, no Google Fonts or other CDNs, so it loads in mainland China.

## Layout

| Path | What it is |
|---|---|
| `index.html` | Home page: hero sky, featured work, more work, about, experience, photography, contact |
| `work/constellation-of-touch.html` | CAT102TC case study (plus the research portfolio) |
| `work/weight-of-the-river.html` | CAT114TC case study (graphic novel and dome) |
| `gallery.html` | Photography |
| `assets/css/site.css` | All styles |
| `assets/js/site.js` | Menu, scroll reveals, the interactive sky |
| `assets/img/` | Images, one folder per project |

## Adding a project

1. Copy `work/constellation-of-touch.html` to `work/<your-project>.html` and replace the text and images.
2. Put images in `assets/img/<your-project>/`. Keep them under about 1600 px wide and save as JPG.
3. On `index.html`, copy one of the tiles in the "More work" grid and point it at the new page. The dashed "In progress" tile is the slot for the Unity, FMOD and XR projects.

## Video

YouTube is blocked in mainland China. Upload videos to Bilibili and use its embed code, or put a short `.mp4` (under about 20 MB) in `assets/video/` and use a `<video>` tag.
