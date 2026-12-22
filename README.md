# Easy Does Co. website

Plain HTML, CSS and JavaScript. No build step and no dependencies.

## View it locally

Run `python3 -m http.server` in this folder and go to http://localhost:8000.

## Files

- `index.html`, `companies.html`, `terms.html`, `privacy.html`, `accessibility.html`, `404.html`
- `css/style.css`: colors, type and spacing are set at the top
- `js/main.js`: mobile menu and the hero image area that widens on scroll
- `fonts/`: Hanken Grotesk, under the SIL Open Font License

The header and footer are repeated in every page, so change them everywhere.

## Adding photos

Image areas are gradients for now. In `css/style.css`, replace the gradient on the matching `.image-...` rule with `background: url("../images/name.webp") center / cover;`.

## Before launch

- Replace the lorem ipsum: leadership bios, the Easy Does IT description, and the terms, privacy and accessibility pages.
- Add the real email and phone in the Contact section of `index.html`.
- Once the domain is chosen, add canonical links, a sitemap and a social sharing image.

## Hosting

Any static host works. Set the error page to `404.html`.
