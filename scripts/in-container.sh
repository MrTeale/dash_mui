#!/usr/bin/env bash
# Runs inside the Playwright container. Use scripts/run-tests.sh instead.
set -euo pipefail

apt-get update -qq
apt-get install -y -qq --no-install-recommends python3-venv >/dev/null
python3 -m venv /opt/venv
. /opt/venv/bin/activate
pip install --quiet -r requirements.txt

npm ci --no-audit --no-fund
npm run build

export VISUAL=1
if [ "${1:-}" = "update" ]; then
    shift
    # Start clean so baselines of deleted stories do not linger.
    rm -rf tests/__screenshots__
    # Runs the whole suite, so a passing update also proves the branch is green.
    exec npx playwright test --update-snapshots "$@"
fi
exec npx playwright test "$@"
