# Islam Abdelbadie, portfolio site

A single page portfolio in the style of a desk photographed from above: an ID badge on a lanyard,
a marker title, a sticky note, a receipt, polaroids that flip, index cards, a laptop lid covered in
stickers, a cork board with certificates and a business card. Light and dark themes, English and
Arabic, and the loose objects can be dragged around on a desktop screen.

The visual direction follows Mahmoud Al AzaZy's portfolio, which Islam pointed to as the reference.
The markup, styles and script here were written for this site from scratch; nothing is copied from
that project's repository.

## Files

    index.html      the page
    css/style.css   layout, themes, the desk objects
    js/main.js      language toggle, theme toggle, drag, flip, copy buttons
    photos/         portrait, project image, the two AOU degree certificates and the two DEPI certificates

Plain HTML, CSS and JS. No build step, no dependencies, no framework.

## Preview locally

Open `index.html` in a browser, or from this folder:

    python3 -m http.server 8000

then open http://localhost:8000

## Publishing

Published with GitHub Pages from a public repo named `islamabdelbadie` under the `IslamAbdelbadea`
account, deploying from the `main` branch, root folder. That gives
`https://islamabdelbadea.github.io/islamabdelbadie/`.

Every asset path in the site is relative (`css/style.css`, `photos/...`, `Islam-Abdelbadie-CV.pdf`),
so the site works unchanged under that subpath. No absolute paths, no build step, no base URL to set.

## Where the content came from

- LinkedIn: linkedin.com/in/islam-abdelbadie (headline, About, education, certifications, contact info)
- GitHub: github.com/IslamAbdelbadea (STREAMIX-Movie-App, My_Portfolio)
- The two AOU certificates, rendered full page from the PDFs he sent: the Open University degree
  (BSc with Second Class Honours) and the Arab Open University equivalency certificate
- The two DEPI certificate images, taken from his own LinkedIn certifications
- Both AOU certificates stay complete on the board. Four private fields are pixelated and frosted
  so they read as redaction: on the equivalency certificate the nationality and date of birth row,
  the GPA and grade in the degree sentence, and the serial number at the foot; on the Open
  University certificate the certificate number. Crests, titles, his name, programme, dates and
  signatures are left legible.
- Portrait from the studio headshot he sent; the older portfolio screenshot from his live site

## Content decisions from Islam

- Contact card: the phone number stays; the email is islambadea124@gmail.com (he corrected this).
- "Things I Built" holds two polaroids: Streamix and the portfolio site. The Movie Recommender
  card was removed because it followed a tutorial, and Streamix already shows a recommender he
  wrote himself. The receipt reads "Projects built 2".
- A third polaroid is reserved for SQLancer, his DEPI graduation project (team of five). It goes
  back into the middle slot once he sends his own description of his part, and the receipt goes
  back to 3.
- Languages card, honest wording: "Arabic (native). English: strong technical reading, speaking
  still improving." Arabic version says the same.
