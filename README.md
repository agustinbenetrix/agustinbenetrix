# Agustín Bénétrix – academic website

Static site (plain HTML + CSS, no build step) for GitHub Pages.

## Publish on GitHub Pages
1. Create a repository (e.g. `agustinbenetrix.github.io` for a user site, or any name for a project site).
2. Upload everything in this folder to the repository root (`index.html` must be at the top level).
3. In the repository go to **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save.
4. The site appears at `https://<username>.github.io/` after a minute or two.

## Use your own domain (agustinbenetrix.org)
Add a file named `CNAME` containing `agustinbenetrix.org` to the repository root, set the same domain under Settings → Pages,
and point your DNS to GitHub Pages as described in GitHub's documentation.

## Things to finish before switching off the WordPress site
- Save the portrait to `images/agustin-benetrix.png` (source: https://agustinbenetrix.org/wp-content/uploads/2026/04/ab_ai_cv.png).
  Until then the page falls back to the WordPress copy.
- Download the files that are still hosted on WordPress (PDFs, the .xlsx and the .zip used on the Data and Research pages), put them in a `files/` folder
  and update the links. They are the URLs that contain `agustinbenetrix.org/wp-content/uploads/`.
- The “Abstract” links on the Research and Home pages point to individual WordPress posts (`agustinbenetrix.org/2026/...`).
  Either keep the WordPress site, or add those abstracts as pages here.

## Updating “What’s new” the easy way (Pages CMS)
The repository contains a `.pages.yml` file that gives you a form for the “What’s new” cards:
1. Go to https://app.pagescms.org and sign in with GitHub.
2. Install the Pages CMS GitHub App on your repository (you can limit it to this one repository).
3. Open the repository, choose “What's new (home page)”, add an entry, upload the picture, and save.
Saving commits the change to GitHub and the site updates within a minute or two.
Cards are ordered automatically by the `date` field (newest first), so a new item never needs to be moved.

## Updating “What’s new” by hand
The cards are read from `data/whats-new.json`. The page shows the first three items, newest first.
To add something new, on GitHub open `data/whats-new.json`, click the pencil icon, paste a new block at the top of the list
(copy an existing one and change it), and choose **Commit changes**. The site updates within a minute or two. No other file needs editing.

Fields: `date` (YYYY-MM-DD, used only to order the cards), `where` (use `*asterisks*` for italics), `title`, `url`, `with` (co-authors, each with `name` and optional `url`),
`image` (a file name in `images/`), `alt`, `actions` (the small links under the title) and an optional `note`.
Only `where`, `title` and `url` are required. Each item in the list is separated by a comma, and the last one has no comma after it.
You can check the file at https://jsonlint.com before committing.

Images: add the file to `images/` (Add file → Upload files). Use a screenshot of the first page, about 650 px wide.
The image fills the card width and shows the top of the page at a 15:8 shape, so lower parts are cropped.
If an item has no `image`, or the file is missing, the picture is simply left out.
Check your publishing agreement before using a journal cover or the published first page.

If you open `index.html` straight from your computer, browsers block reading the JSON file and the page shows the cards
saved inside it. Run `python3 -m http.server` in the folder and visit http://localhost:8000 to preview your edits.

## Editing
Every page is a normal HTML file; styles are in `css/style.css`.
