#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
mkdir -p .work/cache .work/tmp
export TMPDIR="$PWD/.work/tmp"
# Blood requires its private database outside the checkout.
key=$(printf %s "$PWD" | cksum | cut -d' ' -f1)
export BLOOD_DB="${KEEP_DB:-${XDG_CACHE_HOME:-$HOME/.cache}/carapace-keep/$key}"
export XDG_CACHE_HOME="$PWD/.work/cache"
BLOOD="${BLOOD:-$HOME/.blood/toolchains/v0.0.28/blood}"
if [ ! -x "$BLOOD" ]; then BLOOD=blood; fi
if [ "$(uname -s)" = Darwin ]; then
  for tree in /opt/homebrew/opt /usr/local/opt; do
    for ver in @22 '' @21; do
      test ! -x "$tree/llvm$ver/bin/clang" || : "${BLOOD_CC:=$tree/llvm$ver/bin/clang}"
      test ! -x "$tree/lld$ver/bin/wasm-ld" || : "${BLOOD_WASM_LD:=$tree/lld$ver/bin/wasm-ld}"
    done
  done
  export BLOOD_CC BLOOD_WASM_LD
fi
cd sim
if [ "$#" -gt 0 ]; then exec "$BLOOD" "$@"; fi
"$BLOOD" build sim --emit cdylib --target wasm32-unknown-unknown -o ../play/game.wasm
