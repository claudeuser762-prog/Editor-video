#!/usr/bin/env bash
cd "$(dirname "$0")"; T=$(mktemp -d); ../motor/node_modules/.bin/esbuild web/teste.mjs --bundle --platform=node --format=esm --log-level=warning --outfile=$T/t.mjs && node $T/t.mjs; r=$?; rm -r "$T"; exit $r
