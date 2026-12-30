# Installed by desktop-profiles; sourced from ~/.bashrc and ~/.zshrc.
alias vi='vim'
alias python='python3'
alias c='xclip -selection clipboard'
alias v='xclip -o -selection clipboard'

# Skip if the shell already started starship itself.
if command -v starship >/dev/null && ! typeset -f starship_precmd >/dev/null \
    && ! typeset -f prompt_starship_precmd >/dev/null; then
    if [ -n "$ZSH_VERSION" ]; then
        # Manjaro's zsh starts Powerlevel10k, which would keep replacing the prompt.
        if typeset -f powerlevel10k_plugin_unload >/dev/null; then powerlevel10k_plugin_unload; fi
        eval "$(starship init zsh)"
    elif [ -n "$BASH_VERSION" ]; then
        eval "$(starship init bash)"
    fi
fi
