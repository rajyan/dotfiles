#!/usr/bin/env zsh

set -ex

DOTSDIR=${DOTSDIR:-"$( cd -- "$(dirname "$0")" >/dev/null 2>&1 ; pwd -P )"/dots}

# setup dotfiles
for filepath in "$DOTSDIR"/.*
do
    file=${filepath##*/}
    [[ -f "$HOME/$file" ]] && mv -f "$HOME/$file" "$HOME/$file".bak
    ln -svf "$filepath" "$HOME/$file"
done

# init zinit
TERM=xterm-256color zsh -isce exit

# install fonts
if [[ -z $CI ]]; then
    zsh ./fonts.zsh
fi

# remind to switch login shell to zsh
if [[ "$(uname)" == "Darwin" ]]; then
    login_shell=$(dscl . -read "/Users/$USER" UserShell 2>/dev/null | awk '{print $2}')
else
    login_shell=$(getent passwd "$USER" | cut -d: -f7)
fi
if [[ "$login_shell" != "$(which zsh)" ]]; then
    echo "NOTE: your login shell is not zsh. Run: chsh -s $(which zsh)"
fi
