#!/bin/sh
# All checks in N processes at once (two thirds of the machine's cores, at most 8). Prints failures first, then the count.
D=$(mktemp -d); mkdir "$D/out" "$D/claim"; cd "$(dirname "$0")/.." || exit 2
N=${N:-$(( $(getconf _NPROCESSORS_ONLN) * 2 / 3 ))}; [ "$N" -gt 8 ] && N=8; [ "$N" -lt 1 ] && N=1
i=1; while [ $i -le "$N" ]; do CLAIM=$D/claim node tools/check.mjs "$@" > "$D/out/$i" 2>&1 & eval "p$i=$!"; i=$((i + 1)); done
bad=0; i=1; while [ $i -le "$N" ]; do eval "wait \$p$i" || bad=1; i=$((i + 1)); done
cat "$D"/out/* | grep -v '^ok ' ; [ -n "$ALL" ] && cat "$D"/out/* | grep '^ok '; echo "$(cat "$D"/out/* | grep -c '^ok ') checks hold"; rm -r "$D"; exit $bad
