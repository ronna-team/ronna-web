# Release and hosting

A version tag on `main` builds the site, prepares it for the root of ronna.uz and puts it live on the shared hosting at PS Cloud (plan XS, Plesk), where the mail of ronna.uz is too. The admin panel can't run there. It comes later, on a server of our own.

| File | What it does |
| --- | --- |
| `.github/workflows/release.yml` | tag `v*` > build > prepare > branch `release` > wait until ronna.uz shows it |
| `.github/workflows/rollback.yml` | goes back to an earlier version, by hand |
| `prepare.mjs` | rewrites `/ronna-web/` and GitHub Pages addresses to `https://ronna.uz/`; stops the release if one is left or leads nowhere |
| `publish.sh` | writes the branch `release`, checks the site, and puts the version before back if the new one doesn't come up |
| `hosting.htaccess` | the web server rules: 404 page, caching, security headers |
| `Caddyfile`, `server-setup.sh`, `remote.sh`, `ronna-release`, `ronna-forms.*` | for the server of our own, not used now |

The hosting has no SSH. Plesk fetches the branch `release` by itself, so GitHub holds no password of the hosting.

## Set up once

In Plesk, under **Websites & Domains** for ronna.uz:

1. **SSL/TLS Certificates:** install the free Let's Encrypt certificate for ronna.uz and www.ronna.uz, once their DNS points to the hosting.
2. **Hosting Settings:** keep the permanent redirect from HTTP to HTTPS on, and set the preferred domain to ronna.uz without www.
3. **Apache & nginx Settings:** turn off **Smart static files processing** and **Serve static files directly by nginx**. While they are on, the site works, but `.htaccess` is skipped for its files: no caching rules and no security headers.
4. **Logs:** rotate daily and keep 30 days, as the privacy policy promises.
5. Set up the form receiver as `forms/README.md` says: its settings beside `httpdocs`, the PHP version and the scheduled task. A release never touches the settings.

Then connect the repository:

6. Make the branch `release`, empty for now, so that Plesk can find it. From a clone of this repository:

```bash
git push origin "$(git commit-tree "$(git mktree </dev/null)" -m start):refs/heads/release"
```

7. In Plesk, **Git > Add Repository**: remote, `https://github.com/ronna-team/ronna-web.git`, folder `httpdocs`, and first **no** deployment, or Plesk copies `main` there. Under **Change branch and path** choose `release`, then turn on automatic deployment.
8. Copy the webhook address from the repository's settings in Plesk. In GitHub, **Settings > Webhooks > Add webhook**: that address, content type `application/json`, only the push event.
9. In GitHub, add a tag ruleset for `v*`, so that only the people who may release can create, move or delete these tags.

## Release

Before the first one, write the company's 9-digit tax number between the quotes in `site/company.json`. The privacy policy shows it, and a release stops while it is missing.

```bash
git tag v1.0.0 && git push origin v1.0.0
```

Search engines are kept out until the repository variable `SITE_INDEXABLE` is `true`. After changing it, run the last release again.

## Go back

**Actions > Rollback > Run workflow**, with a version or empty for the one before.

## Later: a server of our own, with the admin panel

The site, the admin panel and its database then stand on one server: at least 2 CPU, 4 GB of memory and 40 GB of disk (Java, PostgreSQL, LibreOffice). The site alone would need 1 GB. Any Debian or Ubuntu server works the same.

Bring back both workflows and the Go form receiver (`forms/`) as they were in commit `db2acce`. The workflows send a release over SSH, and `ronna-release` switches it back by itself if its check fails. Then remove the webhook and the repository in Plesk.

1. On your computer, make a deploy key: `ssh-keygen -t ed25519 -N '' -C ronna-deploy -f ronna-deploy`
2. The host sends a user name and a password. Use them once, to put your own key on the server: `ssh-copy-id user@server`. The next step switches passwords off and refuses to run without this key.
3. Copy and run the setup. The firewall then opens ports 22, 80 and 443 only.

```bash
scp -r deploy ronna-deploy.pub user@server:
ssh -t user@server 'sudo bash deploy/server-setup.sh "$(cat ronna-deploy.pub)"'
```

4. On the server, fill in `/etc/ronna-forms.env`. While it is empty, a release that holds the form receiver is switched back. Mail needs outgoing port 587.
5. In GitHub, create the environment `production`. Limit it to tags `v*` and the branch `main` (rollback starts there), and add:

| Name | Kind | Value |
| --- | --- | --- |
| `DEPLOY_SSH_KEY` | environment secret | the private file `ronna-deploy`; delete it from your computer afterwards |
| `DEPLOY_HOST` | environment variable | printed by the setup script; `address:port` if SSH is not on 22 |
| `DEPLOY_KNOWN_HOSTS` | environment variable | printed by the setup script |
| `SITE_INDEXABLE` | repository variable | leave out for now; `true` opens the site to search engines |

6. Add a tag ruleset for `v*`, so that only the people who may release can create, move or delete these tags.

`Caddyfile`, `ronna-release` and `ronna-forms.service` are not part of a release. After a change, run `server-setup.sh` on the server again. Security updates install themselves; after a system upgrade run it again too, since an upgrade switches off added package sources.

### The admin panel on that server

The panel lives in its own repository, ronna-admin, and runs in Docker beside the site. Caddy already gives it `admin.ronna.uz` and the address `/api/public/*` of the site, both on port 8081.

1. Install Docker, clone ronna-admin to `/srv/ronna-admin` and copy `.env.example` to `.env`.
2. In `.env` write `DB_PASSWORD`, `PORT=8081`, `PUBLIC_URL=https://admin.ronna.uz`, `SITE_ORIGINS=https://ronna.uz`, `SITE_TEXTS=https://ronna.uz/_words/texts.json` and the same `RECAPTCHA_SECRET` as in `/etc/ronna-forms.env`.
3. `docker compose up -d`, and point the A record of `admin.ronna.uz` to the server.

While the panel answers, the requests of the site go to it. While it does not, the site stands with its own words and sends the requests to the form receiver.
