#!/bin/bash
# usage: tools/push-batch.sh batch.json  -> add albums, rebuild subgenres, commit, push
f=$(realpath "$1"); cd "$(dirname "$0")/.." || exit 1
out=$(node tools/add-albums.js "$f" 2>&1)
echo "$out" | grep -E "REJECT|Added|Total:"
g=$(node -e "console.log(require('$f').genre)")
n=$(echo "$out" | grep -o "Added [0-9]*" | grep -o "[0-9]*")
t=$(echo "$out" | grep -o "Total: [0-9]*" | grep -o "[0-9]*")
[ "${n:-0}" = "0" ] && exit 0
node tools/build-subgenres.js >/dev/null
git add data/albums.js data/subgenres.js && git commit -qm "Add $n $g albums ($t total)

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01VpgSCESz4eHWyFpBwXAypk"
for i in 1 2 3 4; do git -c push.negotiate=true push -q origin main && echo pushed && break; sleep $((i*2)); done
