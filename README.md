# Ivory & Lace — static website

This is a standalone HTML/CSS/JavaScript website prepared for GitHub and Vercel.

## Files
- `index.html` — homepage
- `collections.html` — bridal collection gallery
- `bespoke.html` — atelier / bespoke experience page
- `contact.html` — enquiry form page
- `css/style.css` — responsive styling
- `js/script.js` — mobile navigation, year and form preview behaviour

## Preview locally
Open `index.html` in a browser. For a local development server, use VS Code Live Server or run `python -m http.server 8000` from this folder and visit `http://localhost:8000`.

## Deploy to Vercel
Import the `ivory-lace` GitHub repository in Vercel. Framework preset: **Other**. Build command: leave blank. Output directory: `.` (or leave default if Vercel detects static files). No environment variables are required for this first deployment.

## Important before launch
- The bridal photographs currently load from the image URLs supplied in the project conversation. For best long-term reliability, download the approved original image files and store them in this repository (for example under `images/`), then update the image paths.
- The contact form is currently a front-end preview only. It validates the fields but does not send email yet. Connect it to a form service or a backend endpoint before publishing it as a live enquiry channel.
- The testimonial copy is starter placeholder wording, not verified customer testimonials. Replace it with approved real bride testimonials and images before public launch.
- Confirm business contact details, social links, privacy notice and any legal details before launch.
