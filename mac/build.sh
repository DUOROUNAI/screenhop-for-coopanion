#!/bin/bash
# Use release archives supplied by the tester. The checkout and installed apps stay untouched.
set -euo pipefail
mac=${1:?Expected the official Coopanion 0.2.28 arm64 zip}
win=${2:?Expected the original screenhop-preview-01 Windows zip}
here=$(cd "$(dirname "$0")" && pwd)
out="$PWD/跨屏散步 Mac.app"
test ! -e "$out" || { echo "Output exists: $out" >&2; exit 1; }
check() { test "$(shasum -a 256 "$1" | cut -d' ' -f1)" = "$2" || { echo "Unexpected SHA256: $1" >&2; exit 1; }; }
check "$mac" 19190087dc10cb233ed2d2c882699ffe6da41f7086d54e02a39ae8b03eb94952
check "$win" a17f72a2ec093a8c22862fa9673c14f5ff3a320153b3c18391a296aa3df0b261
tmp=$(mktemp -d)
trap 'rm -rf -- "$tmp"' EXIT
ditto -x -k "$mac" "$tmp"
unzip -p "$win" review/v0.2.28.patch > "$tmp/preview.patch"
app="$tmp/Coopanion.app"
base="$app/Contents/Resources/app"
pet="$base/node_modules/cortico-world-desktop-pet"
git -C "$pet" apply -p3 "$tmp/preview.patch"
git -C "$pet" apply -p3 "$here/screenhop.patch"
node --check "$pet/host/electron-main.cjs"
node "$here/geometry.cjs" "$pet/host/electron-main.cjs"
# Electron resolves helpers by CFBundleName. Only the visible name changes.
plutil -replace CFBundleIdentifier -string local.screenhop.preview.mac "$app/Contents/Info.plist"
plutil -replace CFBundleDisplayName -string '跨屏散步 Mac' "$app/Contents/Info.plist"
python3 - "$base/app/main.cjs" <<'PY'
from pathlib import Path
import sys
p = Path(sys.argv[1])
s = p.read_text()
key = 'const DATA = process.env.CORTICO_COMPANION_DATA'
assert s.count(key) == 1
p.write_text(s.replace(key, "process.env.CORTICO_COMPANION_DATA = join(app.getPath('appData'), 'ScreenHop-Preview-Mac');\n" + key))
PY
codesign --force --deep --sign - "$app"
codesign --verify --deep --strict "$app"
mv "$app" "$out"
