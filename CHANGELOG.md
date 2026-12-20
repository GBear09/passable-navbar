# Changelog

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
