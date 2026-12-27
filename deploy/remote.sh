#!/bin/bash
# Runs one ronna-release command on the server. Needs HOST, KNOWN_HOSTS and SSH_KEY in the environment.
set -euo pipefail
: "${HOST:?}" "${KNOWN_HOSTS:?}" "${SSH_KEY:?}"

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
(umask 077; echo "$SSH_KEY" >"$tmp/key")
echo "$KNOWN_HOSTS" >"$tmp/known_hosts"

ssh -i "$tmp/key" -o IdentitiesOnly=yes -o BatchMode=yes -o ConnectTimeout=15 \
  -o StrictHostKeyChecking=yes -o UserKnownHostsFile="$tmp/known_hosts" \
  "ssh://deploy@$HOST" "$@"
