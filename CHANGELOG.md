# Changelog

## v1.1.0 — 2026-12-20
- **Interactive swipe-to-close on all sheets**: Drag down smoothly on the sheet handle, header, or top of scrolled content with live velocity tracking and proportional backdrop fade (ignores buttons and sliders).
- **Perpendicular expanding `More` navbar**: Clicking `More` now expands a matching M3E pill popover directly perpendicular to the navbar (above bottom dock, below top bar, or beside left/right rails) using the same `.nav-item` buttons and badges.
- **Better active-player quick switching**: Fixes swipe-vs-click collision on the mini-player pill, restricts cycling to active (`playing`/`paused`) speakers, adds M3 carousel pagination dots, and turns the `N active` chip into a tappable perpendicular Active Zone Quick-Switcher with inline play/pause.
- **Reliable bottom scroll offset (`auto_padding.offset_px`)**: Uses a live `ResizeObserver` on the dock and applies bottom spacer padding directly to the active view layout element (`hui-sections-view` / `hui-masonry-view`) without double-counting `env(safe-area-inset-bottom)`.

## v1.0.0 — 2026-12-20
- Initial release of **Passable Navbar** (hybrid global `passable_navbar:` + `custom:passable-navbar-card` Lovelace card).
- Material 3 Expressive design system with local Lit extraction, surface container hierarchy, expressive spring motion, light/dark theme safety, and `prefers-reduced-motion` support.
- Support for `floating` and `docked` styles across `bottom`, `left`, `right`, and `top` positions.
- Support for segmented navigation pills (`segment_break: true`) and detached `standalone_buttons` (leading/trailing, grouped pills or standalone circular/pill FABs).
- Unified user & breakpoint `profiles` (phone, desktop, wall panels) with `route_overrides` and dynamic safe-area `auto_padding`.
- Declarative per-route severity-ranked `badge_rules` (`danger`, `warning`, `info`, `success`, `primary`) with `More` overflow badge aggregation.
- Smart mini-player pill with album-art palette extraction, progress hairline, swipe/cycle zone switching, and `quick_launch` / `default_player` / `hide` idle modes.
- Zero-scroll native M3E bottom sheets embedding `<passable-media-player-card>` (`layout: "hub"`, `mode: "in-card"`, `height: "100%"`) and any Passable card via `sheet_card` actions (including `browser_mod.close_popup` compatibility for `auto_close_when_empty` and `close_on_send`).
- Visual UI Editor (`getConfigElement()`) and `getGridOptions()` support for card mode.
