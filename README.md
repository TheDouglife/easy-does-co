# Easy Does Co. website

Plain HTML, CSS and JavaScript. No build step and no dependencies.

## View it locally

Run `python3 -m http.server` in this folder and go to http://localhost:8000.

## Files

- `index.html`, `about.html`, `blog.html`, `contact.html`, `privacy.html`, `terms.html`, `404.html`
- `blog/`: one HTML file per post. To add one, copy an existing post, then add it to the list in `blog.html`.
- `css/style.css`: colors, type and spacing are set at the top
- `js/main.js`: mobile menu, launch-date wording and the "Easy does ..." picker
- `fonts/`: Anybody and Instrument Sans, both under the SIL Open Font License

The header and footer are repeated in every page, so change them everywhere.

## Before launch

- Add the real email and phone in `contact.html` (highlighted in yellow on the page).
- Have the privacy policy and terms reviewed. They are drafts, and must change if analytics or forms are added.
- Once the domain is chosen, add canonical links, a sitemap and a social sharing image.

## Hosting

Any static host works. Set the error page to `404.html`.
