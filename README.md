# Hosting Your Project Online

A short guide to hosting a files-only web project with GitHub Pages. It was made for the INST309 hosting workshop, Fall 2026.

Live site: add the link here after you publish, for example `https://USERNAME.github.io/hosting-guide/`

## What is in this folder

| File | What it is |
|---|---|
| `index.html` | The start page. A host opens this file first. |
| `quick-steps.html` | The steps alone, with a box to tick for each one. |
| `guide.html` | The same steps, each with notes on what is happening and why. |
| `how-it-works.html` | Five pictures that explain hosting, commits and branches. |
| `other-routes.html` | Netlify, projects that need a server, and keeping a site hidden. |
| `prompts.html` | Prompts to give an AI assistant, with copy buttons. |
| `domain.html` | How to add a domain of your own with the Student Developer Pack. |
| `style.css` | The styles for every page. |
| `site.js` | The menu, the ticks, the fill-in boxes and the copy buttons. |
| `README.md` | This file. |

## How it is published

The same way the guide describes. These files sit at the top level of a GitHub repository, and GitHub Pages serves them from the `main` branch. There is no build step. Every link between the files is a relative path, so the folder also works when you double-click `index.html`.

## Changing it

Open a file on GitHub, choose the pencil, edit, and commit. The site updates in a minute or two.

The fonts load from Google Fonts. Everything else is in this folder.
