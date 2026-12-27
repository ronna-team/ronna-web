# ronna-forms

Checks Google reCAPTCHA for the order forms of ronna.uz and mails each request. Go, standard library only.

**Goal:** every request from a person reaches the mailbox, and bots do not.

| Question | Metric |
| --- | --- |
| Is every form post checked? | Posts mailed without a passed check: 0 |
| Does any request get lost? | `saved` lines minus `mail sent` lines in the log: 0 |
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
2. The visitor ticks the consent box; without it nothing is sent. On send, the page gets a token and posts it with the fields and `consent: true` to `POST /api/request`.
3. The service checks the token with Google: valid, action `request`, our host, score 0.5 or more.
4. The request is written to disk, with the consent, and only then does the visitor see "sent".
5. The mail goes out at once. If the mail server refuses, it is tried again after 1, 2, 4 ... up to 60 minutes. The file is deleted after the mail server has taken it.

| Answer | When | The visitor is told |
| --- | --- | --- |
| 202 | saved | sent, we will contact you |
| 400 | wrong or oversized fields, or no consent | check the details |
| 403 | no token, or Google said no | press again or call |
| 429 | more than 10 tries in 10 minutes from one address | try in 10 minutes |
| 503 | Google cannot be reached, wrong secret, disk trouble | try a little later or call |

If Google cannot be reached, nothing unchecked is accepted, and what was typed stays in the form. Over the free quota Google itself lets everybody through; the log then says so.

## Why these choices

- **Score-based key:** no puzzle for visitors, and Google advises it over the checkbox.
- **SiteVerify:** Google still supports it, and it needs one secret instead of a service account.
- **Port 587 by default:** hosts often block 25 and 465. If PS Cloud leaves only 465 open, set `SMTP_PORT=465`.

## Set up

### 1. reCAPTCHA key (the owner's Google account)

1. Open the Google Cloud console, pick or create a project, and open **Google Cloud Fraud Defense** (the new name of reCAPTCHA).
2. **Keys** > **Create key**. Application type **Web**. Leave **Disable domain verification** off.
3. **Add a domain**: `ronna.uz`. It covers `www.ronna.uz`.
4. Leave challenges off, so the key is score-based, and press **Create key**.
5. Copy the **Key ID** into `SITE_KEY` in `send-request.js`. It is public.
6. Open the key, **Integration** tab, **Use legacy key** or **Integrate with a third-party service or plugin**. Put the secret it shows into the env file on the server, and nowhere else.

### 2. Env file on the server, `/etc/ronna-forms.env`

| Name | Meaning |
| --- | --- |
| `RECAPTCHA_SECRET` | secret from step 6 |
| `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS` | the sending mail account |
| `SMTP_PORT` | empty means 587 with STARTTLS; 465 also works, with TLS from the start |
| `MAIL_FROM` | sender, an address that account may send from |
| `MAIL_TO` | where requests arrive |
| `RECAPTCHA_HOSTS` | optional, `ronna.uz,www.ronna.uz` |
| `RECAPTCHA_MIN_SCORE` | optional, `0.5` |
| `LISTEN_ADDR` | optional, `127.0.0.1:8090` |

The service exits at start and names every variable that is missing.

### 3. Service

The binary runs as `/srv/ronna/current/ronna-forms`; unit, Caddyfile and env example come with the deployment files. The unit **must** have `StateDirectory=ronna-forms` and `StateDirectoryMode=0700`: unsent requests wait in `/var/lib/ronna-forms`, outside the release folder.

`GET /healthz` answers 200 while the service runs and says how many requests are unsent. It is not reachable from outside.

## Develop

```bash
go vet ./... && go test -race ./...
CGO_ENABLED=0 go build -trimpath -ldflags='-s -w' -o ronna-forms .
LIVE=1 go test -run Live -v   # asks Google with its published test secret
```
