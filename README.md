# dsh-opaque-surfaces

Keeps the **two DeepSeek Harness surfaces that must stay readable** solid:

1. **Dialogs (settings included)**: pinned to the active theme's solid neutral, with the blur removed.
2. **The right sidebar's tabs while the panel is expanded to fullscreen**: `[data-dockkit-host]`, `[data-dockkit-pane]`, `[data-dockkit-empty]` and `[data-dockkit-float]` keep their fill.

Everything else — chat, sidebar, composer, panel frame, split cells and menus — keeps whatever translucency the theme or wallpaper plugin applies.

## What it fixes

Translucent themes, wallpaper plugins (such as `dsh-wallpaper-bg`) and any plugin that makes UI surfaces transparent also make the surfaces that carry text see-through:

- **Dialogs** sit directly on the wallpaper or the chat behind them, so small text washes out.
- **The right sidebar** looks fine at its normal width, but once the panel is expanded to fullscreen (a plain CSS layout state, `[data-sidebar-right-panel="fullscreen"]` — not the Fullscreen API), the tab below, or the chat behind the panel, bleeds its text through the tab on top.

This bundle fixes only those two places and leaves the rest of the translucency alone.

## Install

```sh
dsh plugin --profile <profile> add dsh-opaque-surfaces
```

On Desktop you can also install it from **Settings → Plugins**, then refresh the page (or restart DSH).

## Scope

- Dialogs: `body [role="dialog"]` and the tokens inside it; `--dsw-static-neutral-bluish-00` in light mode, `-950` in dark mode.
- Fullscreen right sidebar: only while `[data-sidebar-right-panel="fullscreen"]` is set; a solid neutral base with the theme's `--dsw-alias-bg-layer-2` tint on top, so the surface keeps the palette.
- No theme token is rewritten, no network request is made, and no other plugin's source is read.
- Overlaps with older standalone bundles that do the same (such as `dsh-opaque-settings`); one is enough, and having both is harmless.

## Uninstall

Remove the plugin and refresh the page. It stores no state.

## License

MIT
