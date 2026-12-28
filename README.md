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
| `site/public/privacy` | Privacy policy; its Russian and English text is in `site/i18n` like every other page |
| `site/company.json` | The company's tax number for the policy, one place for all three languages |
| `site/public/404.html` | Not-found page, also redirects older addresses |
| `site/public/_blocks` | Shared parts: pages, service types, dust effects, screens |
| `site/public/_ds` | Design system tokens and styles |
| `site/public/_ds/fonts.css`, `site/public/assets/fonts` | The fonts, served from our own address, with their licences |
| `site/public/_blocks/shared/send-request.js` | Sends both order forms, with the consent box and Google reCAPTCHA |
| `site/public/_blocks/shared/panel.js` | Puts in what was published in the admin panel: texts, order of services, menu, form, languages, contacts. Works only on the hosts listed in `site/i18n/lang.js`; without an answer the site stands with its own words |
| `site/i18n/catalogue.mjs` | Lists every text of the site for the admin panel (`_words/texts.json`) |
| `site/public/_blocks/shared/analytics.js` | Asks before visits are counted, then loads Google Tag Manager with Google Analytics inside it; the container ID goes here |
| `forms` | The PHP receiver that checks reCAPTCHA and posts each request to a private Telegram channel. A release puts `forms/api` at `/api/` |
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
- Phone, email, Telegram and address are in `site/public/_blocks/pages/footer.js`, one list for the whole site. The other social links are still samples.
- The order forms send only on ronna.uz, and only once `SITE_KEY` is set in `send-request.js`. Everywhere else they say they are a sample. Setup: `forms/README.md`.
- **The tax number in `site/company.json` is empty.** A release stops until its 9 digits are there; development builds work without it.
- Google Tag Manager loads only on ronna.uz and only after the visitor answers "Ha" (`ID` in `analytics.js`). Google Analytics is set up in the container, so its own tag must not be added to the site.
