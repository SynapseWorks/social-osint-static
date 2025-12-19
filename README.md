# Social OSINT – Static Version (Option 3)

This directory contains a fully static implementation of the Social OSINT
tool.  It allows you to input a username or a first/last name and generates
profile or search links for a curated set of popular social networks.  Since
everything happens client‑side, no backend or API is required; you can host
these files directly on GitHub Pages.

## Contents

* `index.html` – User interface with fields for username and name, platform
  checkboxes, and a button to generate results.
* `style.css` – Dark, hacker‑themed styling shared with the FastAPI version.
* `app.js` – JavaScript that builds URLs for selected platforms and writes them to the page.

## How it works

1. Enter either a **username** or both a **first** and **last name**.  If you
   provide a username, the tool links directly to the profile pages (for example,
   `https://twitter.com/username`).  If you provide a name, it instead links to
   a Google search containing the name and platform name (for example,
   `https://www.google.com/search?q=First+Last+twitter`).
2. Select the social platforms you want to generate links for.
3. Click **Generate Links** to produce a list of URLs that open in new tabs.

This approach is completely free and does not require any third‑party API or
server.  However, it cannot automatically detect whether a profile exists;
instead, it provides convenient shortcuts to profile pages or search results.

## Hosting

To host on GitHub Pages, simply push this directory to a repository’s
`docs/` folder or the root of a `gh-pages` branch, and enable GitHub Pages in the
repository settings.