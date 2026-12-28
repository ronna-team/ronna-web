# Release and server

A version tag on `main` builds the site, prepares it for the root of ronna.uz and puts it live. A release that fails its check on the server is switched back by itself.

| File | What it does |
| --- | --- |
| `.github/workflows/release.yml` | tag `v*` > build > prepare > send > switch |
| `.github/workflows/rollback.yml` | goes back to an earlier version, by hand |
| `prepare.mjs` | rewrites `/ronna-web/` and GitHub Pages addresses to `https://ronna.uz/`; stops the release if one is left or leads nowhere |
| `ronna-release` | on the server: unpack, switch, check, keep the last 5. The deploy key can run nothing else |
| `remote.sh` | calls `ronna-release` over SSH with the pinned host key |
| `server-setup.sh` | Caddy, users, firewall, SSH with keys only, logs kept for 30 days |
| `Caddyfile`, `ronna-forms.service`, `ronna-forms.env.example` | HTTPS and files, the form receiver, its settings |

## Set up once

The site, the admin panel and its database stand on one server. The site alone needs 1 GB of memory; with the panel (Java, PostgreSQL, LibreOffice) take at least 2 CPU, 4 GB of memory and 40 GB of disk. Any Debian or Ubuntu server works the same.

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

## The admin panel on the same server

The panel lives in its own repository, ronna-admin, and runs in Docker beside the site. Caddy already gives it `admin.ronna.uz` and the address `/api/public/*` of the site, both on port 8081.

1. Install Docker, clone ronna-admin to `/srv/ronna-admin` and copy `.env.example` to `.env`.
2. In `.env` write `DB_PASSWORD`, `PORT=8081`, `PUBLIC_URL=https://admin.ronna.uz`, `SITE_ORIGINS=https://ronna.uz`, `SITE_TEXTS=https://ronna.uz/_words/texts.json` and the same `RECAPTCHA_SECRET` as in `/etc/ronna-forms.env`.
3. `docker compose up -d`, and point the A record of `admin.ronna.uz` to the server.

While the panel answers, the requests of the site go to it. While it does not, the site stands with its own words and sends the requests to the form receiver.

## Release

Before the first one, write the company's 9-digit tax number between the quotes in `site/company.json`. The privacy policy shows it, and a release stops while it is missing.

```bash
git tag v1.0.0 && git push origin v1.0.0
```

Each version is released once. To release the same commit again, for example after setting `SITE_INDEXABLE`, push a new tag.

Look at the site before DNS points to the server: `ssh -L 8080:localhost:8080 you@server`, then open http://localhost:8080. When it is right, point the A records of `ronna.uz` and `www.ronna.uz` to the server, and Caddy gets the certificates itself.

## Go back

**Actions > Rollback > Run workflow**, with a version or empty for the one before.

## Change the server files

`Caddyfile`, `ronna-release` and `ronna-forms.service` are not part of a release. After a change, run `server-setup.sh` on the server again.

Security updates install themselves. Ubuntu 22.04 gets them until May 2027: move to 24.04 before then with `sudo do-release-upgrade`, or attach Ubuntu Pro. After either, run `server-setup.sh` again, since an upgrade switches off added package sources.
