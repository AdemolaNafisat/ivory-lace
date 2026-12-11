# Ivory & Lace — static website

A standalone HTML/CSS/JavaScript website for GitHub and Vercel.

## Files
- `index.html` — homepage with the original-style hero and Made for Queens image carousel
- `collections.html` — bridal collection gallery
- `bespoke.html` — atelier / bespoke experience page
- `contact.html` — simplified, centred enquiry form
- `css/style.css` — responsive styling
- `js/script.js` — mobile navigation, carousel, scroll reveal and form preview behaviour
- `images/hero-original-reference.webp` — cropped from the approved mobile screenshot to preserve the original hero composition

## Preview locally
Open `index.html` in a browser. For a local development server, run `python -m http.server 8000` from this folder and visit `http://localhost:8000`.

## Deploy to Vercel
Import the `ivory-lace` GitHub repository in Vercel. Framework preset: **Other**. Build command: leave blank. Output directory: `.`. No environment variables are required.

## Notes before public launch
- The approved hero screenshot was used as a temporary visual asset because the original standalone photograph was not included in the supplied ZIP. The headline and CTA are part of that screenshot image; the CTA has a transparent clickable link over it. For a fully editable, higher-resolution hero, replace `images/hero-original-reference.webp` with the original standalone bridal photograph and put the headline/button back in HTML.
- Other bridal photographs continue to load from the WordPress media URLs already present in the supplied project.
- The contact form is currently a front-end preview only. It validates fields but does not send email. Connect it to a form service or backend endpoint before publishing it as a live enquiry channel.
- Testimonial copy is starter wording and should be replaced with approved real bride testimonials before public launch.
