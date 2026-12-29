# Desktop profiles

Recreates my KDE Plasma 6 desktop on a fresh install, with a separate look per profile.

| Profile | Colours | Wallpapers |
|---|---|---|
| `everforest` | Everforest (snapshot of the original desktop, December 2026, with newer wallpapers) | forest river |
| `rose-pine` | Rosé Pine Moon | the same river at night |
| `dune` | Dune, a custom sand and clay palette | dunes with a dried-out river bed |

## Fresh install

1. Install Kubuntu and copy this folder over. Step 2 downloads the font, unless
   `FiraCode.zip` is in a `fonts` folder next to this one.
2. Once per machine: `./desktop-profile system`
   Add `--login` to set the login screen wallpaper too.
3. Logged in to Plasma as each user, apply the profile you want:
   - Everforest: `/opt/desktop-profiles/desktop-profile apply everforest --layout`
   - Rosé Pine: `/opt/desktop-profiles/desktop-profile apply rose-pine --layout`
   - Dune: `/opt/desktop-profiles/desktop-profile apply dune --layout`
4. Log out and in.

Connect all monitors before step 3: panels are only created on connected screens.
Plasma ties panels to screen numbers, so after changing monitors run `apply NAME --layout` again.
Step 2 puts a copy in `/opt` because other users cannot read this home folder.
After editing a profile here, run step 2 again to refresh that copy.

To switch looks within one account, run `apply` without `--layout`.

## Commands

| Command | Does |
|---|---|
| `system` | Once per machine: install packages and the font, copy this kit to `/opt`. Uses sudo |
| `system --login` | Also set the login screen theme and wallpaper, for all users |
| `list` | Show profiles; `*` marks the active one |
| `apply NAME` | Apply a profile. `--dry-run` previews it |
| `apply NAME --layout` | Also rebuild the panels. **Removes existing panels** |
| `check NAME` | List differences between this desktop and a profile. Changes nothing |
| `restore` | Undo the last `apply`. `--list` shows older backups to restore by name |
| `new NAME --from OTHER` | Start a new profile from a copy |

## Changing things

- One profile: `profiles/NAME/profile.toml` (palette, fonts, wallpapers, terminal, vim) and `profiles/NAME/wallpapers/`.
- All profiles: `common/settings.toml` (KDE settings), `common/layout.js` (panels), `common/shell.sh` (aliases).
- The palette generates the KDE, Konsole and starship colours. To replace a generated
  file for one profile, put your own in its folder: `kde.colors`, `konsole.colorscheme`,
  `konsole.profile`, `starship.toml`, `vimrc`, `shell.sh`, `layout.js`.
- Already replaced or fixed, so palette edits don't reach them: `everforest` KDE colours
  (`kde.colors`) and terminal (stock Breeze), `rose-pine` terminal (`konsole.colorscheme`).
- Vim colours come from the theme in `[vim]`, not the palette. `dune` repeats its palette
  there, so change both.

`apply` replaces the `~/.vimrc` and `~/.config/starship.toml` symlinks with real files,
so each user can have different colours. The files they pointed to are not modified.

## What is customised

| Area | Customisation |
|---|---|
| Colour scheme | Set by the profile, on top of Breeze Dark |
| Window style | Breeze; window menu, application menu and on-all-desktops buttons on the left |
| Icons, cursor | breeze-dark; breeze_cursors, size 30 |
| Fonts | FiraCode Nerd Font 10 throughout (small text 8), slight hinting |
| Wallpapers | Chosen per screen: portrait, ultrawide (optional), primary, secondary; plus lock screen |
| Panels | The same on every screen: at the top, floating, 40 px, numbered desktops, seconds in the clock, battery always in the tray. Ungrouped tasks, no pinned apps |
| Desktop widget | Large FiraCode clock on the primary screen, another on a portrait screen |
| Windows | 4 desktops in a row, centred placement, cube effect, "informative" Alt+Tab |
| KRunner | Most search plugins off (files, bookmarks, history, web shortcuts) |
| File dialogs, Dolphin | Hidden files shown in dialogs; Dolphin menu bar hidden |
| Konsole | FiraCode Light 11, custom tab titles, no menu bar or movable toolbars |
| Shell | starship prompt with segments in the profile's colours; aliases `vi`, `python`, `c`, `v` |
| Vim | Theme set by the profile, line numbers, cursor line |
| Login screen | Breeze with a mountain wallpaper (`system --login`; one for all users) |

GTK apps follow automatically: Plasma syncs its colours, fonts and cursor to them.