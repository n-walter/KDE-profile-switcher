# Installed by desktop-profiles; sourced from ~/.bashrc.
alias vi='vim'
alias python='python3'
alias c='xclip -selection clipboard'
alias v='xclip -o -selection clipboard'

# Skip if ~/.bashrc already started starship itself.
if command -v starship >/dev/null && ! declare -F starship_precmd >/dev/null; then
    eval "$(starship init bash)"
fi
