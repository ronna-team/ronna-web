# Ronna website

Live: https://ronna-team.github.io/ronna-web/

The website of Ronna, a full-cycle IT company. The interface language is Uzbek.

## Structure

| Path | What it holds |
| --- | --- |
| `site/index.html` | Entry page and the opening loader |
| `site/i18n/translate.mjs` | Makes the Russian and English pages, and what search engines read: canonical and language links, schema.org data. All of it comes from each page's own `<title>` and description |
| `site/src/page` | Home page: markup, styles, animation engine, dust signs |
| `site/public/services` | One page per service |
| `site/public/contact` | Contact page |
| `site/public/404.html` | Not-found page, also redirects older addresses |
| `site/public/_blocks` | Shared parts: pages, service types, dust effects, screens |
| `site/public/_ds` | Design system tokens and styles |
| `site/public/_blocks/shared/send-request.js` | Sends both order forms, with Google reCAPTCHA |
| `site/public/_blocks/shared/analytics.js` | Google Tag Manager for every page, with Google Analytics inside it; the container ID goes here |
| `forms` | The Go service that checks reCAPTCHA and mails each request |
| `build.sh` | Builds the site into `site-<time>/ronna-web` |

The built site is on the `gh-pages` branch.

## Development

```bash
npm install
npm run dev
npm run build
```

## Status

- Search engines are kept out until the repository variable `SITE_INDEXABLE` is `true`; the release then also has a `sitemap.xml`.
- Phone, email and Telegram are in `site/public/_blocks/pages/footer.js`, one list for the whole site. The address (only the city) and the other social links are still samples.
- The order forms send only on ronna.uz, and only once `SITE_KEY` is set in `send-request.js`. Everywhere else they say they are a sample. Setup: `forms/README.md`.
- Google Tag Manager loads only on ronna.uz (`ID` in `analytics.js`). Google Analytics is set up in the container, so its own tag must not be added to the site.
