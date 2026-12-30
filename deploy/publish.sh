#!/bin/bash
# Puts a version on the branch "release". Plesk on the hosting fetches that branch and copies it into httpdocs.
#   publish.sh release <tag> <folder>   the folder becomes the whole content of the branch
#   publish.sh rollback [<tag>]         an earlier version again, by default the one before
# Then waits until ronna.uz shows it. A new version that doesn't come up is taken back.
set -euo pipefail

SITE=${SITE:-https://ronna.uz}
TRIES=${TRIES:-30}
export GIT_AUTHOR_NAME='github-actions[bot]' GIT_AUTHOR_EMAIL='41898282+github-actions[bot]@users.noreply.github.com'
export GIT_COMMITTER_NAME=$GIT_AUTHOR_NAME GIT_COMMITTER_EMAIL=$GIT_AUTHOR_EMAIL

die() { echo "publish: $*" >&2; exit 1; }
status() { curl -s -m 10 -o /dev/null -w '%{http_code}' "$SITE$1" || true; }

# put <tree> <tag>: one more commit on the branch, history is never rewritten
put() {
  local commit
  commit=$(git commit-tree "$1" ${live:+-p "$live"} -m "$2")
  git push -q origin "$commit:refs/heads/release"
  live=$commit
}

healthy() {
  [[ $(status /) == 200 && $(status /no-such-page) == 404 ]] || return 1
  git cat-file -e "$live:api/request.php" 2>/dev/null || return 0
  [[ $(status /api/request.php) == 405 ]]   # the form receiver is ready, and only takes POST
}

comes_up() {
  local want i
  want=$(git show "$live:release.txt")
  for ((i = 0; i < TRIES; i++)); do
    if [[ $(curl -fs -m 10 "$SITE/release.txt?$RANDOM") == "$want" ]]; then
      sleep 5   # the rest of the files, and PHP's memory of the old ones
      healthy && return
    fi
    sleep 10
  done
  return 1
}

live=
if git fetch -q origin release 2>/dev/null; then live=$(git rev-parse FETCH_HEAD); fi

case ${1:-} in
  release)
    tag=${2:?which tag?} dir=$(realpath "${3:?which folder?}") before=$live
    [[ -f $dir/index.html ]] || die "no site in $dir"
    echo "$tag ${GITHUB_RUN_ID:-local}.${GITHUB_RUN_ATTEMPT:-0}" >"$dir/release.txt"
    index=$(mktemp -u)
    trap 'rm -f "$index"' EXIT
    GIT_INDEX_FILE=$index git --git-dir="$(git rev-parse --absolute-git-dir)" --work-tree="$dir" -C "$dir" add -Af --sparse .   # the workflow checks out only deploy/
    put "$(GIT_INDEX_FILE=$index git write-tree)" "$tag"
    if ! comes_up; then
      [[ -n $before ]] || die "$tag is not up at $SITE, and there is no earlier version"
      put "$before^{tree}" "$(git log -1 --format=%s "$before")"
      die "$tag did not come up at $SITE, the version before it is back on the branch"
    fi
    ;;
  rollback)
    [[ -n $live ]] || die "nothing was released yet"
    if [[ -n ${2:-} ]]; then
      from=$(git log --format='%H %s' "$live" | awk -v tag="$2" '$2 == tag && !found { print $1; found = 1 }')
      [[ -n $from ]] || die "$2 was never released"
    else
      from=$(git rev-parse -q --verify "$live^") || die "no earlier version"
    fi
    tag=$(git log -1 --format=%s "$from")
    put "$from^{tree}" "$tag"
    comes_up || die "$tag is on the branch, but $SITE does not show it"
    ;;
  *) die "use release <tag> <folder> or rollback [<tag>]" ;;
esac
echo "live: $tag"
