#!/bin/bash
# Prepares a fresh Debian or Ubuntu server, and applies later changes to the files in this folder. Safe to run again.
#   sudo bash server-setup.sh "ssh-ed25519 AAAA... ronna-deploy"
set -euo pipefail
cd "$(dirname "$0")"

die() { echo "server-setup: $*" >&2; exit 1; }

deploy_key=${1:-}
[[ $EUID -eq 0 ]] || die "run as root"
[[ $deploy_key == ssh-ed25519\ * ]] || die "pass the public half of the deploy key"

# Passwords are switched off below, so whoever runs this must already have a key here.
admin_home=$(getent passwd "${SUDO_USER:-root}" | cut -d: -f6)
[[ -s $admin_home/.ssh/authorized_keys ]] || die "add your own SSH key first: run ssh-copy-id from your computer"

echo "== Packages"
export DEBIAN_FRONTEND=noninteractive
apt-get update -q
apt-get install -yq curl gpg sudo ufw unattended-upgrades
curl -fsSL https://dl.cloudsmith.io/public/caddy/stable/gpg.key | gpg --dearmor --yes -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
curl -fsSL https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt -o /etc/apt/sources.list.d/caddy-stable.list
chmod o+r /usr/share/keyrings/caddy-stable-archive-keyring.gpg /etc/apt/sources.list.d/caddy-stable.list
apt-get update -q
apt-get install -yq caddy

echo "== Deploy user: its key can run ronna-release and nothing else"
id deploy &>/dev/null || useradd --create-home --shell /bin/bash deploy
install -d -o deploy -g deploy /srv/ronna /srv/ronna/releases
install -d /home/deploy/.ssh
echo "restrict,command=\"/usr/local/bin/ronna-release\" $deploy_key" >/home/deploy/.ssh/authorized_keys
install -m 755 ronna-release /usr/local/bin/ronna-release
echo 'deploy ALL=(root) NOPASSWD: /usr/bin/systemctl restart ronna-forms.service' >/etc/sudoers.d/ronna
chmod 440 /etc/sudoers.d/ronna
visudo -cqf /etc/sudoers.d/ronna

echo "== Form receiver"
[[ -e /etc/ronna-forms.env ]] || install -m 600 ronna-forms.env.example /etc/ronna-forms.env
install -m 644 ronna-forms.service /etc/systemd/system/ronna-forms.service
systemctl daemon-reload
systemctl enable ronna-forms.service

echo "== Caddy"
caddy validate --config Caddyfile --adapter caddyfile
install -m 644 Caddyfile /etc/caddy/Caddyfile
systemctl reload-or-restart caddy

# Error records can hold a visitor's address; the privacy policy says they are gone after 30 days. Files of one day let the journal drop them on time, and rsyslog must not keep copies with a rule of its own.
echo "== Logs: 30 days"
install -d /etc/systemd/journald.conf.d
cat >/etc/systemd/journald.conf.d/00-ronna.conf <<'CONF'
[Journal]
MaxRetentionSec=30day
MaxFileSec=1day
ForwardToSyslog=no
CONF
systemctl restart systemd-journald

echo "== Firewall"
ufw allow OpenSSH
ufw allow 80/tcp
ufw allow 443
ufw --force enable

echo "== SSH: keys only"
cat >/etc/ssh/sshd_config.d/00-ronna.conf <<'CONF'
PasswordAuthentication no
KbdInteractiveAuthentication no
PermitRootLogin prohibit-password
CONF
sshd -t
systemctl try-reload-or-restart ssh

ip=$(ip -4 route get 1.1.1.1 | sed -n 's/.* src \([0-9.]*\).*/\1/p')
echo
echo "Done. GitHub variables for the production environment:"
echo "  DEPLOY_HOST=$ip"
echo "  DEPLOY_KNOWN_HOSTS=$ip $(cut -d' ' -f1,2 /etc/ssh/ssh_host_ed25519_key.pub)"
echo "If this server is behind NAT, put its public address in both instead."
