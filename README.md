# Style Body Repairs website

A one-page website for Style Body Repairs, a panel beater at 17 Windale St, Dandenong VIC 3175. It is plain HTML, CSS and JavaScript, so there is nothing to install or build.

## Folders

```
index.html          the home page
privacy.html        privacy page (linked from the quote form and the footer)
404.html            "page not found" page
robots.txt          tells search engines they can index the site
sitemap.xml         list of pages for search engines
CREDITS.txt         licences for the 3D car, fonts and map
css/style.css       all the styles, one section after another in page order
js/main.js          everything that moves: hero, form, sliders, reviews, opening hours, map
js/cars.js          car makes and models for the quote form (one make per line)
assets/favicon.svg  browser tab icon
assets/fonts/       Instrument Serif, Pinyon Script, Manrope
assets/images/
  hero/             spray booth and the car at each repair stage (d = desktop, m = mobile, s = still photos)
  services/         one photo per service
  colours/          the finished car in each paint colour
  work/             before and after photos
  quote/            car outline for "Where is the damage?"
  map/              map pictures, from Australia down to the street
docs/               design notes and the work plan
```

## See it on your computer

Some parts (the car search, the hero animation) don't run when you open `index.html` straight from the folder. Start a small local server instead:

```
python -m http.server 8000
```

Then open http://localhost:8000.

## Put it online

Upload the whole folder to any static host, such as Netlify, Vercel, Cloudflare Pages or GitHub Pages. Set `404.html` as the "not found" page if your host asks for one.

## Before launch: what the client needs to confirm or supply

1. **Domain.** The pages use `https://style-body-repairs.vercel.app/` as the address. When the client's domain is ready, replace it in `index.html`, `privacy.html`, `robots.txt` and `sitemap.xml`.
2. **Quote form delivery.** At the moment the form builds a text or WhatsApp message that the customer sends from their own phone. To get quotes with photos straight to the shop's email:
   - Sign up with a form service that accepts file uploads, such as Formspree or Basin.
   - Paste its address into `SEND_TO` in `js/main.js` (line 95), for example `const SEND_TO = 'https://formspree.io/f/abcd1234';`.
   - Send a test quote with photos.
3. **More before and after jobs.** Two jobs are in: the silver car's doors and the yellow Nissan's bumper.
   - Put each new pair of photos in `assets/images/work/`, about twice as wide as they are tall.
   - Add a line to `shotsBA` in `js/main.js` (line 191) and a button with the job's name in the `#jobs` list in `index.html`, in the same order.
4. **Review quotes.** The five reviews are summaries. To show a customer's own words, add `quote: '...'` to that review in `js/main.js` (line 200). The card label then changes to "Google review" by itself. Use only real wording, with the customer's permission.
5. **Google numbers.** The 5.0 rating, 308 reviews and 304 five-star figures are from December 2026. Update them in `index.html` when they change.
6. **Opening hours.** These are in `index.html` (the hours list and the `openingHoursSpecification` near the top) and in `js/main.js` (line 234, in minutes from midnight).
7. **Privacy page.** It's a plain-English draft. Have the owner check that it matches how they actually handle customer details.

## Credits

See `CREDITS.txt`.
