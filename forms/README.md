# ronna-forms

Checks Google reCAPTCHA for the order forms of ronna.uz and posts each request to a private Telegram channel. PHP 8.2 or newer with curl and mbstring, and gd for the pictures; no other packages, so it runs on shared hosting.

**Goal:** every request from a person reaches the channel, and bots do not.

| Question | Metric |
| --- | --- |
| Is every form post checked? | Requests in the channel without a passed check: 0 |
| Does any request get lost? | `saved` lines minus `sent` lines in the site's error log: 0 |
| Are real visitors turned away? | `recaptcha rejected` lines, by score |
| Do we stay in Google's free quota? | Checks a month, of 10,000 |

## Which forms

| Form | Pages | Code |
| --- | --- | --- |
| Order form | home | `site/public/_blocks/service-types/ui.js` |
| Order form | contact, company, 13 services | `site/public/_blocks/service-types/request-form.js` |

Both send through `site/public/_blocks/shared/send-request.js`, in all three languages. The search boxes only filter the page and send nothing. `_blocks/body/body.js` holds an older form that no page loads; it is left alone.

`ui.js` says it is generated from `ui.src.js`, which is not in this repository. Make the same change there (two `RonnaRequest` lines at the end of `U.forma`), or the next generation removes reCAPTCHA from the home page.

## How a request travels

1. The visitor starts to fill the form, and the page fetches Google's script. A page nobody types on loads nothing from Google.
2. The visitor ticks the consent box; without it nothing is sent. On send, the page gets a token and posts it with the fields and `consent: true` to `/api/request.php`.
3. The receiver checks the token with Google: valid, action `request`, our host, score 0.5 or more.
4. The request is written to disk, and only then does the visitor see "sent".
5. It goes to Telegram at once, whole. If Telegram does not take it, it is tried again with the next request and by a scheduled task every 5 minutes. The file is deleted after Telegram has taken it.

| Answer | When | The visitor is told |
| --- | --- | --- |
| 202 | saved | sent, we will contact you |
| 400 | wrong or oversized fields, or no consent | check the details |
| 403 | no token, or Google said no | press again or call |
| 429 | more than 10 tries in 10 minutes from one address | try in 10 minutes |
| 503 | Google cannot be reached, wrong settings, disk trouble | try a little later or call |

A `GET` answers 405 when `settings.ini` is complete and 503 when it is not. It asks neither Google nor Telegram, so a release can be checked with it.

If Google cannot be reached, nothing unchecked is accepted, and what was typed stays in the form. Over the free quota Google itself lets everybody through; the log then says so.

If the connection breaks after Telegram took a message but before it said so, the message comes twice, with the same number at the foot of the receipt. It is never lost.

When the admin panel answers, the page sends the requests to the panel instead (`send-request.js`), and this receiver rests.

## Why these choices

- **A receipt in Telegram:** each request comes as a picture of a till receipt, drawn by PHP's `gd` (`Paper.php`). The name and the contact are repeated under it, because nothing in a picture can be pressed or copied. A task longer than 16 rows, or with signs the font lacks, follows whole as text.
- **Text when a picture fails:** without `gd`, or when Telegram refuses the picture, the same request goes as text with a bold name for every part. `send.php check` says which of the two it will be. What a visitor types is escaped, and links get no preview.
- **Private channel only:** before each sending the receiver asks Telegram about the channel and sends nothing to a public one, because requests hold names and phone numbers.
- **Score-based key:** no puzzle for visitors, and Google advises it over the checkbox.
- **SiteVerify:** Google still supports it, and it needs one secret instead of a service account.

## Where it stands on the hosting

```
httpdocs/              the public folder: the site
  api/                 forms/api from this repository, put there by the release
ronna-forms/           beside it, not public, made once by hand
  settings.ini         secrets; a release never touches it
  unsent/, tries.json  made by the receiver
```

## Set up

### 1. reCAPTCHA key (the owner's Google account)

1. Open the Google Cloud console, pick or create a project, and open **Google Cloud Fraud Defense** (the new name of reCAPTCHA).
2. **Keys** > **Create key**. Application type **Web**. Leave **Disable domain verification** off.
3. **Add a domain**: `ronna.uz`. It covers `www.ronna.uz`.
4. Leave challenges off, so the key is score-based, and press **Create key**.
5. Copy the **Key ID** into `SITE_KEY` in `send-request.js`. It is public.
6. Open the key, **Integration** tab, **Integrate with a third-party service or plugin**. Put the secret it shows into `settings.ini` on the hosting, and nowhere else.

### 2. Bot and channel (the owner's Telegram)

1. In BotFather, take the token of the bot. If the token was ever sent in a chat, `/revoke` it first and use the new one.
2. Add the bot to the private channel as an administrator with **Post messages** and nothing else.

### 3. Settings on the hosting

In Plesk, **Files**, make the folder `ronna-forms` beside `httpdocs`, and in it `settings.ini` from `forms/settings.ini.example`:

| Name | Meaning |
| --- | --- |
| `RECAPTCHA_SECRET` | secret from step 1 |
| `TELEGRAM_TOKEN` | the bot's token |
| `TELEGRAM_CHAT` | the number of the private channel, with its minus |
| `RECAPTCHA_HOSTS` | optional, `ronna.uz,www.ronna.uz` |
| `RECAPTCHA_MIN_SCORE` | optional, `0.5` |

### 4. Scheduled task

In Plesk, **PHP Settings**: PHP 8.2 or newer. If the list offers FPM, take it: the visitor is then answered before the request goes to Telegram. With FastCGI it works too, and the visitor waits for Telegram, at most a few seconds. Then **Scheduled Tasks** > **Add Task** > **Run a PHP script**:

| Field | Value |
| --- | --- |
| Script path | `httpdocs/api/send.php` |
| Run | every 5 minutes, cron style `*/5 * * * *` |
| Notify | errors only |

### 5. Check

Make the same task once with the argument `check` and press **Run Now**. It sends nothing and says whether Google takes the secret, whether the channel is private and whether the bot may post there. Remove it afterwards. Then send one real request from the site.

## Develop

Font: JetBrains Mono, SIL Open Font License (`api/src/paper/mono-license.txt`).

```bash
php forms/tests/run.php   # the real receiver, against stand-ins for Google and Telegram
```

`RECAPTCHA_URL` and `TELEGRAM_URL` in `settings.ini` point the receiver at stand-ins; leave them out on the hosting.
