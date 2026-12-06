#!/usr/bin/env zsh

set -eux

WORKDIR=$(mktemp -d)
trap 'rm -rf "$WORKDIR"' EXIT

if [[ "$(uname)" == "Darwin" ]]; then
    font_dir="$HOME/Library/Fonts"
else
    font_dir="$HOME/.local/share/fonts"
    mkdir -p "$font_dir"
fi

# install powerline fonts
git clone https://github.com/powerline/fonts.git --depth=1 "$WORKDIR/fonts"
"$WORKDIR/fonts/install.sh"

# install source han code jp (prebuilt release asset)
curl -fL "https://github.com/adobe-fonts/source-han-code-jp/releases/download/2.012R/SourceHanCodeJP.ttc" \
    -o "$font_dir/SourceHanCodeJP.ttc"

# reset font cache on Linux
if [[ "$(uname)" != "Darwin" ]] && which fc-cache >/dev/null 2>&1; then
    fc-cache -f "$font_dir"
fi
