# Desktop profiles

Recreates my KDE Plasma 6 desktop on a fresh install, with a separate look per profile.

| Profile | Colours | Wallpapers |
|---|---|---|
| `everforest` | Everforest (snapshot of the original desktop, December 2026, with newer wallpapers) | forest river |
| `rose-pine` | Rosé Pine Moon | the same river at night |
| `dune` | Dune, a custom sand and clay palette | dunes with a dried-out river bed |
| `nord` | Nord, with a slightly lighter red | a frozen river and snowy firs |
| `iceberg` | Iceberg | a fjord at night with ice floes |
| `tidepool` | Tidepool, a custom teal and coral palette | a rocky coast at low tide |

## Fresh install

1. Install Kubuntu, Arch or Manjaro with KDE Plasma 6 and copy this folder over.
   On Arch and Manjaro, update first: `sudo pacman -Syu`.
2. Once per machine: `./desktop-profile system`
   Add `--login` to set the login screen wallpaper too.
3. Logged in to Plasma as each user, apply the profile you want:
   - Everforest: `/opt/desktop-profiles/desktop-profile apply everforest --layout`
   - Rosé Pine: `/opt/desktop-profiles/desktop-profile apply rose-pine --layout`
   - Dune: `/opt/desktop-profiles/desktop-profile apply dune --layout`
   - Nord: `/opt/desktop-profiles/desktop-profile apply nord --layout`
   - Iceberg: `/opt/desktop-profiles/desktop-profile apply iceberg --layout`
   - Tidepool: `/opt/desktop-profiles/desktop-profile apply tidepool --layout`
4. Log out and in.

Connect all monitors before step 3: panels are only created on connected screens.
Plasma ties panels to screen numbers, so after changing monitors run `apply NAME --layout` again.
Step 2 puts a copy in `/opt` because other users cannot read this home folder.
After editing a profile here, run step 2 again to refresh that copy.

On other distros, `system` lists the packages to install yourself and does the rest.
`system --login` only supports SDDM and is skipped with other login managers.

To switch looks within one account, run `apply` without `--layout`. The performance monitors
change colour too; monitors you added yourself are left alone.

## Commands

| Command | Does |
|---|---|
| `system` | Once per machine: install packages and the font, copy this kit to `/opt`. Uses sudo |
| `system --login` | Also set the login screen theme and wallpaper, for all users |
| `list` | Show profiles; `*` marks the active one |
| `apply NAME` | Apply a profile. `--dry-run` previews it |
| `apply NAME --layout` | Also rebuild the panels and add the desktop clock and charts. **Removes existing panels** |
| `check NAME` | List differences between this desktop and a profile. Changes nothing |
| `restore` | Undo the last `apply`. `--list` shows older backups to restore by name |
| `new NAME --from OTHER` | Start a new profile from a copy |

## Changing things

- One profile: `profiles/NAME/profile.toml` (palette, fonts, wallpapers, terminal, vim) and `profiles/NAME/wallpapers/`.
- All profiles: `common/settings.toml` (KDE settings), `common/layout.js` (panels), `common/monitors.js` (monitor colours), `common/shell.sh` (aliases).
- The palette generates the KDE, Konsole and starship colours. To replace a generated
  file for one profile, put your own in its folder: `kde.colors`, `konsole.colorscheme`,
  `konsole.profile`, `starship.toml`, `vimrc`, `shell.sh`, `layout.js`.

`apply` replaces the `~/.vimrc` and `~/.config/starship.toml` symlinks with real files,
so each user can have different colours. The files they pointed to are not modified.
It also adds a few lines to `~/.bashrc`, and to `~/.zshrc` if you use zsh, to load the prompt
and aliases. In zsh, starship replaces Powerlevel10k, which Manjaro uses by default.

## What is customised

| Area | Customisation |
|---|---|
| Colour scheme | Everforest, on top of Breeze Dark |
| Window style | Breeze; menu, minimise and on-all-desktops buttons on the left |
| Icons, cursor | breeze-dark; breeze_cursors, size 30 |
| Fonts | FiraCode Nerd Font 10 throughout (small text 8), slight hinting |
| Wallpapers | Chosen per screen: portrait, ultrawide (optional), primary, secondary; plus lock screen |
| Panels | The same on every screen: at the top, floating, 40 px, numbered desktops, seconds in the clock, battery always in the tray. Ungrouped tasks, no pinned apps |
| Performance monitors | In every panel: small line charts for CPU, RAM, GPU (if there is one) and network, in the profile's colours. Hover for the value, click for a larger chart. Also as large charts above the clock on the primary screen; they keep their place if you move them |
| Desktop widget | Large FiraCode clock on the primary screen, another on a portrait screen |
| Windows | 4 desktops in a row, centred placement, cube effect, "informative" Alt+Tab |
| KRunner | Most search plugins off (files, bookmarks, history, web shortcuts) |
| File dialogs, Dolphin | Hidden files shown in dialogs; Dolphin menu bar hidden |
| Konsole | FiraCode Light 11, custom tab titles, no menu bar or movable toolbars |
| Shell | starship prompt with Everforest segments; aliases `vi`, `python`, `c`, `v` |
| Vim | everforest theme, line numbers, cursor line |
| Login screen | Breeze with a mountain wallpaper (`system --login`; one for all users) |

GTK apps follow automatically: Plasma syncs its colours, fonts and cursor to them.

# Usage of AI in this project
Which parts of this are AI? Yes.
- images are based on another wallpaper I had on my phone for years and cannot find the original source for. Would love to attribute otherwise (if you know or made the image in sources/lake_mountains.png, please let me know!)
- all code was written by claude. I looked at some of it (mostly out of curiosity) but other than that, purely vibecoded. Use or change it however you like but do not trust it.