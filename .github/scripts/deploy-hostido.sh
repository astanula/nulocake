#!/usr/bin/env bash
set -euo pipefail

: "${HOSTIDO_FTPS_HOST:?Missing FTPS host}"
: "${HOSTIDO_FTPS_USERNAME:?Missing FTPS username}"
: "${LFTP_PASSWORD:?Missing FTPS password}"
HOSTIDO_FTPS_PORT="${HOSTIDO_FTPS_PORT:-21}"
DELETE_OBSOLETE="${DELETE_OBSOLETE:-false}"

[[ "$HOSTIDO_FTPS_HOST" =~ ^[A-Za-z0-9][A-Za-z0-9.-]*$ ]]
[[ "$HOSTIDO_FTPS_PORT" =~ ^[0-9]{1,5}$ ]]
(( 10#$HOSTIDO_FTPS_PORT >= 1 && 10#$HOSTIDO_FTPS_PORT <= 65535 ))
case "$DELETE_OBSOLETE" in
  true|false) ;;
  *) echo "DELETE_OBSOLETE must be true or false" >&2; exit 1 ;;
esac

test -f dist/index.html
test -f dist/.htaccess
test -f dist/deploy-version.txt
test -d dist/_astro
test -z "$(find dist -type l -print -quit)"
for protected in .hostido-deploy-target .well-known; do
  test ! -e "dist/$protected"
  test ! -L "dist/$protected"
done

ftps() {
  {
    printf '%s\n' \
      'set cmd:fail-exit yes' \
      'set net:timeout 30' \
      'set net:max-retries 2' \
      'set ftp:passive-mode yes' \
      'set ftp:ssl-force yes' \
      'set ftp:ssl-protect-data yes' \
      'set ssl:verify-certificate yes' \
      'cd /'
    cat
  } | lftp --norc --env-password \
    --user "$HOSTIDO_FTPS_USERNAME" \
    -p "$HOSTIDO_FTPS_PORT" "ftp://$HOSTIDO_FTPS_HOST"
}

ftps <<'LFTP'
get .hostido-deploy-target -o hostido-target.txt
bye
LFTP
[[ "$(tr -d '\r' < hostido-target.txt)" == 'nulocake.pl' ]]

ftps <<'LFTP'
mirror --reverse --parallel=2 --no-perms --exclude-glob='*.html' --exclude-glob='.htaccess' --exclude-glob='deploy-version.txt' dist/ .
mirror --reverse --parallel=1 --no-perms --transfer-all --include-glob='*/' --include-glob='*.html' dist/ .
put dist/.htaccess -o .htaccess
bye
LFTP

if [[ "$DELETE_OBSOLETE" == 'true' ]]; then
  # Excluded remote entries are retained. Never add --delete-excluded here.
  cleanup_options=(
    --reverse --delete --parallel=1 --no-perms
    --exclude-glob=.hostido-deploy-target
    --exclude-glob=.well-known
    --exclude-glob=.well-known/
    '--exclude-glob=.well-known/**'
    --exclude-glob=deploy-version.txt
  )
  echo "Cleanup preview (the same cleanup will run immediately afterwards):"
  printf 'mirror %s --dry-run dist/ .\nbye\n' "${cleanup_options[*]}" | ftps
  echo "Deleting obsolete files, preserving the deployment marker and .well-known:"
  printf 'mirror %s dist/ .\nbye\n' "${cleanup_options[*]}" | ftps
fi

ftps <<'LFTP'
put dist/deploy-version.txt -o deploy-version.txt
bye
LFTP
