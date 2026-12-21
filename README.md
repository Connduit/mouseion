# Mouseion

Personal projects and notes, published with GitHub Pages under `/mouseion/`.

## Repository layout

- `index.html` features selected projects. `projects.html` lists the collection.
- `garage/index.html` links to the vehicle notes and build plans in `garage/`.
- `finance/` contains the **Rent or Buy a Home?** calculator, its styles and calculation logic.
- `assets/` holds shared CSS, JavaScript and SVG illustrations.
- `404.html` redirects legacy page URLs on GitHub Pages and handles unknown paths.

## Local development

From the directory **containing** the mouseion checkout, run
`npx --yes http-server@14.1.1 mouseion -a 127.0.0.1 -p 8000 -c-1`
and open the server root. No build is required. To test the production path,
serve a directory containing only the mouseion folder and visit `/mouseion/`.
The legacy redirects require a server that serves the project’s 404.html for missing URLs.

## Adding content

Use lowercase, hyphenated filenames. Keep topic-specific files together and
link them from the relevant index. Use relative links so the site works under
the GitHub Pages project path. Check navigation and both themes on mobile and desktop.
