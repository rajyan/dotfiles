skip_global_compinit=1

export EDITOR='vim'
export VISUAL='vim'
export PAGER='less'
[ -f "$HOME/.cargo/env" ] && . "$HOME/.cargo/env"

# git credential manager store
if [[ "$(uname)" == "Linux" ]]; then
    export GCM_CREDENTIAL_STORE=secretservice
elif [[ "$(uname)" == "Darwin" ]]; then
    export GCM_CREDENTIAL_STORE=keychain
fi
