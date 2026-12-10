/**
 * Client half: keep the surfaces that carry text solid.
 *
 * Two surfaces in DSH must stay readable no matter how translucent the theme or
 * wallpaper plugin makes everything else:
 *
 * 1. Dialogs (`[role="dialog"]`). Themed surfaces (`--dsw-alias-bg-*`) and
 *    wallpaper plugins can render a dialog translucent, which washes out its
 *    text over a bright or busy background. Pin that subtree to the solid
 *    neutral of the active theme and drop the blur.
 *
 * 2. The right sidebar's tabs while the panel is expanded to fullscreen
 *    (`[data-sidebar-right-panel="fullscreen"]`). DSH expands this panel with a
 *    plain CSS layout state, not the Fullscreen API. Once `[data-dockkit-host]`,
 *    `[data-dockkit-pane]`, `[data-dockkit-empty]` and `[data-dockkit-float]`
 *    lose their fill, the tab below — or the chat behind the panel — bleeds its
 *    text through the tab on top. Pin only those four surfaces to a solid
 *    neutral base with the theme's layer-2 tint on top, keeping the palette.
 *
 * Every other surface (chat, sidebar, composer, panel frame, split cells,
 * dividers, menus) is left untouched. The fullscreen selectors out-specify a
 * wallpaper plugin's own `!important` cleanup without relying on sheet order.
 */
window.__ModuleLoader__.load({
  id: 'dsh-opaque-surfaces',
  factory() {
    const TARGETS = [
      '[data-dockkit-host]',
      '[data-dockkit-pane]',
      '[data-dockkit-empty]',
      '[data-dockkit-float]',
    ]
    const scope = '[data-sidebar-right-panel="fullscreen"]'

    const fullscreenLight = TARGETS.map(
      (target) => `body #root ${scope} ${target}`,
    ).join(',')

    const fullscreenDark = TARGETS.map(
      (target) => `body[data-ds-dark-theme] #root ${scope} ${target}`,
    ).join(',')

    const CSS = [
      // ---------- Dialogs: solid theme surface, no blur ----------
      'body [role="dialog"]{',
      '--dsw-alias-bg-base:var(--dsw-static-neutral-bluish-00);',
      '--dsw-alias-bg-layer-1:var(--dsw-static-neutral-bluish-00);',
      '--dsw-alias-bg-layer-2:var(--dsw-static-neutral-bluish-00);',
      '--dsw-alias-bg-layer-3:var(--dsw-static-neutral-bluish-00);',
      'background-color:var(--dsw-static-neutral-bluish-00)!important;',
      'backdrop-filter:none!important;',
      '-webkit-backdrop-filter:none!important;',
      '}',
      'body[data-ds-dark-theme] [role="dialog"]{',
      '--dsw-alias-bg-base:var(--dsw-static-neutral-bluish-950);',
      '--dsw-alias-bg-layer-1:var(--dsw-static-neutral-bluish-950);',
      '--dsw-alias-bg-layer-2:var(--dsw-static-neutral-bluish-950);',
      '--dsw-alias-bg-layer-3:var(--dsw-static-neutral-bluish-950);',
      'background-color:var(--dsw-static-neutral-bluish-950)!important;',
      '}',
      // ---------- Fullscreen right sidebar: solid tab surfaces ----------
      // Solid neutral base + theme tint: the base blocks the text underneath,
      // the tint keeps the surface in the active palette instead of a flat
      // black/white rectangle.
      `${fullscreenLight}{`,
      'background-color:var(--dsw-static-neutral-bluish-00)!important;',
      'background-image:linear-gradient(var(--dsw-alias-bg-layer-2),var(--dsw-alias-bg-layer-2))!important;',
      '}',
      `${fullscreenDark}{`,
      'background-color:var(--dsw-static-neutral-bluish-950)!important;',
      '}',
    ].join('')

    let tag

    function mount() {
      if (tag !== undefined || typeof document === 'undefined') return
      tag = document.createElement('style')
      tag.dataset.plugin = 'dsh-opaque-surfaces'
      tag.textContent = CSS
      document.head.appendChild(tag)
    }

    function unmount() {
      if (tag === undefined) return
      tag.remove()
      tag = undefined
    }

    return {
      apply() {
        mount()
        return unmount
      },
    }
  },
})
