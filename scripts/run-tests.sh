#!/usr/bin/env bash
# Run the whole suite (smoke, behaviour, visual) inside the pinned Playwright
# container. This is the only place visual baselines are rendered, so local
# runs and CI produce identical pixels.
#
#   scripts/run-tests.sh            compare against the committed baselines
#   scripts/run-tests.sh update     re-render every baseline
#
# Extra arguments are passed to `playwright test`.
set -euo pipefail
cd "$(dirname "$0")/.."

version=$(node -p "require('./package.json').devDependencies['@playwright/test']")
image="mcr.microsoft.com/playwright:v${version}-noble"

# node_modules is an anonymous volume so the container's install never
# touches the host's.
exec docker run --rm --ipc=host \
    -e CI \
    -v "$PWD":/work -v /work/node_modules -w /work \
    "$image" bash scripts/in-container.sh "$@"
