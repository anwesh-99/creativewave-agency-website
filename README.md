# CreativeWave — Digital Agency Website

A customized, multi-page front-end portfolio project. It demonstrates HTML5, CSS3, responsive layouts, JavaScript, jQuery, browser storage, DOM manipulation and Git-ready project organisation.

## Pages
- `index.html` — landing page and agency overview
- `about.html` — studio story, values and process
- `services.html` — service descriptions
- `portfolio.html` — concept work with category filters
- `pricing.html` — pricing cards with one-time/monthly toggle
- `calculator.html` — interactive project cost estimator
- `contact.html` — client-side validated enquiry form

## Run locally (Windows 11)
1. Extract the ZIP.
2. Open the `CreativeWave` folder in Google Antigravity or VS Code.
3. Open the integrated terminal.
4. Run `py -m http.server 5500`
5. Visit `http://localhost:5500` in Chrome.

You can also open `index.html` directly, but a local server is recommended.

## Technologies
- HTML5
- CSS3 (custom responsive layout; no build step)
- Vanilla JavaScript
- jQuery 3.7.1 (loaded from the official jQuery CDN)
- Google Fonts

An internet connection is needed for the CDN-hosted jQuery and fonts. The rest of the project is local.

## Important project scope
This is a front-end demonstration. It has no backend, database, authentication, email delivery or real payment processing. The contact form validates in the browser only. The estimator calculates an illustrative price locally. The pricing and portfolio examples are fictional; portfolio items are self-initiated concept work, not client engagements.

## Suggested Git workflow
```bash
git init
git add .
git commit -m "Initial CreativeWave website"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

## Interview preparation
Be ready to explain:
1. How the responsive navigation works.
2. How `data-category` attributes drive portfolio filtering.
3. How the estimator combines base price, page count and add-ons.
4. How the pricing toggle updates `data-once` and `data-monthly` values.
5. How jQuery handles form submission, validation and feedback.
6. Why localStorage is used for the theme preference.
