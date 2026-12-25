#!/bin/sh
# All checks in four processes at once. Prints failures first, then the count.
D=$(mktemp -d); cd "$(dirname "$0")/.." || exit 2
for i in 1 2 3 4; do PART=$i/4 node tools/check.mjs "$@" > "$D/$i" 2>&1 & eval "p$i=$!"; done
bad=0; for i in 1 2 3 4; do eval "wait \$p$i" || bad=1; done
cat "$D"/[1-4] | grep -v '^ok ' ; [ -n "$ALL" ] && cat "$D"/[1-4] | grep '^ok '; echo "$(cat "$D"/[1-4] | grep -c '^ok ') checks hold"; rm -r "$D"; exit $bad
