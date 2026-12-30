# Massna Ijaz, machine learning and deep learning engineer

This is the website of [Massna Ijaz](https://github.com/massna-ijaz), a machine learning and deep learning engineer and final-year computer science student at the University of Gujrat, Pakistan. His research is on **computer vision** for **remote sensing** and **medical images**. The site is built with **React 19** and **Vite**, without a UI library. It has a home page and one page for each of his Python libraries: [Kasauti](https://massnaijaz.xyz/kasauti/) finds hallucinations in RAG answers, [Fehrist](https://massnaijaz.xyz/fehrist/) searches the text inside Notion pages, [Baaz](https://massnaijaz.xyz/baaz/) names the place in a satellite picture, [Braid](https://massnaijaz.xyz/braid/) joins several neural networks into one classifier, and [Ferry](https://massnaijaz.xyz/ferry/) sends large files from a link straight to Google Drive.

**Live site:** https://massnaijaz.xyz

![The top of the page: clouds open over an aerial landscape with a portrait, a square lens changes from infrared to edges, max pooling and land cover, and day turns into night](docs/preview.webp)

## What is on the page

- An aerial landscape drawn by code on a canvas: fields, a river, houses, traffic, boats and a plane, by day and by night.
- A lens with real image filters. False-colour infrared, Sobel edges, max pooling and a small land cover classifier read the pixels in the browser, frame by frame.
- Three research figures to try: sixteen networks shown as fields, sized by the features they add, squeeze-and-excitation attention in four steps, and twenty votes that decide when a cancer screening model should ask a person.
- The publication with citations in APA, IEEE and BibTeX, a diagram of how each system works, and a chart of study, research and work.
- On the page about Kasauti, a touchstone that tests four answers: words with a source leave gold. On the page about Fehrist, a drawer of index cards: the card that a search finds comes up. On the page about Baaz, four pictures from above with the place that it names. On the page about Braid, a plait with one strand for each network and what it gains. On the page about Ferry, a boat that carries a file across the river, also when the laptop is off. All five show what the libraries really did.

| Day | Night |
| --- | --- |
| ![Portfolio of Massna Ijaz by day, with a square lens that shows the land in infrared](docs/day.jpg) | ![The same page by night, with lit houses and a lit highway](docs/night.jpg) |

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
| `npm run build:single` | Puts the home page into one file, `single/index.html`, that opens with a double-click |

## Put it online

On [Vercel](https://vercel.com/new), import this repository and press Deploy. There is nothing to set up: Vercel finds Vite, runs `npm run build` and serves `dist`.

The canonical address, the sitemap, `robots.txt` and the picture for shared links follow the domain of the Vercel project. After you add a domain of your own, wait until it opens in the browser and then redeploy once so that they pick it up. If the site should use one certain address, for example the one with `www`, set the environment variable `SITE_URL` to it.

## Change it

| To change | Edit |
| --- | --- |
| Any text, link, project or date, and what search engines show | `src/data/content.js` |
| The photo | `src/assets/massna-ijaz.webp`, a cut-out with a transparent background |
| The pictures for shared links | `public/massna-ijaz.jpg`, and `public/kasauti.jpg`, `public/fehrist.jpg`, `public/baaz.jpg`, `public/braid.jpg` and `public/ferry.jpg` for the libraries, 1200 by 630 pixels |
| The small photo in the browser tab | `public/favicon.ico`, `public/favicon-192.png` and `public/apple-touch-icon.png` |
| The square photo for search engines | `public/massna-ijaz-photo.jpg` |
| Colours for day and night | the top of `src/styles/base.css` |

To add a page for another library, write its text into `libraries` in `src/data/content.js`, add it to `projects` with its `page`, copy the folder `fehrist`, and give it a figure in `src/LibraryPage.jsx` and a word or a sign in `src/data/words.js`.

To add a "Download my CV" button, put the PDF in `public` and write its name after `cv:` in `src/data/content.js`.

## How it is made

| Folder | What is in it |
| --- | --- |
| `src/components` | One file for each part of the page |
| `src/scene` | The landscape, the clouds, the lens filters and the animation loop |
| `src/data` | All the text |
| `scripts` | The build, which writes the finished text into the page, and the search data |

- The full text of all pages is in the HTML before any script runs, with schema.org data for the person, the paper, the projects and the libraries. `llms.txt` is a plain summary for AI assistants, with short questions and answers.
- Everything works with a keyboard and a screen reader, the animation can be paused, and visitors who ask for less motion get a still picture.
- The landscape is code. Besides HTML, CSS and JavaScript, a visitor loads only the photo, the font and the tab icon.

The font is [Overpass](https://overpassfont.org), and the Urdu words are drawn from [Noto Nastaliq Urdu](https://github.com/notofonts/nastaliq). Both are under the SIL Open Font License.
