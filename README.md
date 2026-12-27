# Massna Ijaz, research portfolio

The website of [Massna Ijaz](https://github.com/massna-ijaz), a computer science student at the University of Gujrat, Pakistan, who does research in **computer vision**, **remote sensing** and **medical imaging**. It is a single page built with **React 19** and **Vite**, without a UI library.

**Live site:** https://massna-ijaz-portfolio.vercel.app

![The top of the page: clouds open over an aerial landscape with a portrait, a square lens changes from infrared to edges, max pooling and land cover, and day turns into night](docs/preview.webp)

## What is on the page

- **A living aerial landscape.** Fields, a river, houses, traffic, boats and a plane are drawn by code on a canvas, by day and by night.
- **A lens with real image filters.** False-colour infrared, Sobel edges, max pooling and a small land cover classifier read the pixels in the browser, frame by frame.
- **Three research figures to try.** Sixteen networks shown as fields, sized by the features they add. Squeeze-and-excitation attention in four steps. Twenty votes that decide when a cancer screening model should ask a person.
- **Publication, projects and timeline.** Citations in APA, IEEE and BibTeX, a diagram of how each system works, and a chart of study, research and work.

| Day | Night |
| --- | --- |
| ![Portfolio of Massna Ijaz by day, with an infrared lens over the portrait](docs/day.jpg) | ![The same page by night, with lit houses and a lit highway](docs/night.jpg) |

## Run it

You need [Node.js](https://nodejs.org) 20.19 or newer (22.12 or newer on version 22).

```
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Opens the site for editing and updates it while you type |
| `npm run build` | Makes the finished site in `dist` |
| `npm run preview` | Shows the finished site |
| `npm run build:single` | Puts the whole site into one file, `single/index.html`, that opens with a double-click |

## Put it online

On [Vercel](https://vercel.com/new), import this repository and press Deploy. There is nothing to set up: Vercel finds Vite, runs `npm run build` and serves `dist`.

The canonical address, the sitemap, `robots.txt` and the picture for shared links follow the domain of the Vercel project. After you add a domain of your own, redeploy once so that they pick it up. If the site should use one certain address, for example the one with `www`, set the environment variable `SITE_URL` to it.

## Change it

| To change | Edit |
| --- | --- |
| Any text, link, project or date, and what search engines show | `src/data/content.js` |
| The photo | `src/assets/massna-ijaz.webp`, a cut-out with a transparent background |
| The picture for shared links | `public/massna-ijaz.jpg`, 1200 by 630 pixels |
| Colours for day and night | the top of `src/styles/base.css` |

To add a "Download my CV" button, put the PDF in `public` and write its name after `cv:` in `src/data/content.js`.

## How it is made

| Folder | What is in it |
| --- | --- |
| `src/components` | One file for each part of the page |
| `src/scene` | The landscape, the clouds, the lens filters and the animation loop |
| `src/data` | All the text |
| `scripts` | The build, which writes the finished text into the page, and the search data |

- **Easy to find.** The full text is in the HTML before any script runs, with schema.org data for the person, the paper and the projects.
- **Easy to use.** Everything works with a keyboard and a screen reader, the animation can be paused, and visitors who ask for less motion get a still picture.
- **Light.** The landscape is code, so the photo, the font and one share picture are the only files besides HTML, CSS and JavaScript.

The font is [Overpass](https://overpassfont.org), under the SIL Open Font License.
