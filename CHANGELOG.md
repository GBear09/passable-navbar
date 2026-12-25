# Changelog

## v1.1.6 — 2026-12-25
- **Full-screen mobile media sheets**: Expanded `.popup-sheet.fill-height` to fill the mobile viewport (`100dvh` × `100%`, edge-to-edge with `env(safe-area-inset-top, 0px)`) to maximize screen real estate and control accessibility across screen sizes.
- **Taller/wider desktop modal**: Increased `@media (min-width: 768px)` `.popup-sheet.fill-height` dimensions to `min(92vw, 960px)` × `min(90dvh, 860px)` with `max-height: calc(100dvh - 40px)`.

## v1.1.5 — 2026-12-25
- **Dynamic width-aware overflow (zero cropping)**: Added `_computePrimaryRouteCount()` to estimate horizontal capacity after accounting for viewport width, segment chrome, and visible standalone buttons (such as the trailing `3D` button), automatically moving extra routes into the `More` popover on narrower screens so buttons never crop.
- **Scrollable `More` popover & narrow-screen safety**: Added `max-height: calc(100dvh - 180px); overflow-y: auto;` to `.more-popover`, `min-width: 0` on `.nav-segment`, and a `@media (max-width: 360px)` compact padding rule.

## v1.1.4 — 2026-12-21
- **Prevent media sheet remount on pause**: Keyed the mounted `<passable-media-player-card>` stably as `"media"` while the sheet is open, tracked the active room via `passable-media-room-changed` and `_sheetMediaEntityId`, and synced the header `Switch` button through `setActiveRoom(entityId)`.
- **Sticky paused speaker & priority ranking**: Ranked actively `playing` speakers ahead of `paused` speakers when `active_when: "playing_or_paused"`, and kept a speaker pinned after pausing it from the navbar pill until you switch rooms or reopen the sheet.
- **Smart Music Assistant resume routing**: Routed Play/Resume/Pause to the paired `*_ma` Music Assistant entity when the track is MA-backed (with `music_assistant.play_media` fallback if the MA queue was cleared while idle).

## v1.1.3 — 2026-12-20
- **Inline Skip Next button on media player chip**: Added a `mdi:skip-next` control next to Play/Pause on the navbar media pill when the active player supports skipping (`NEXT_TRACK` feature flag) and is playing or paused.
- **Music Assistant queue awareness**: `_nextTrack()` targets the active Music Assistant entity when playing/paused so queue and radio skips work properly, falling back to the hardware entity otherwise.
- **Touch-swipe isolation**: Stopped `touchstart`/`touchend` propagation on Play/Pause and Skip Next buttons so tapping controls never triggers horizontal speaker cycling.

## v1.1.2 — 2026-12-20
- **Fixed nested popup swipe-to-close isolation**: Scoped sheet drag-handle detection strictly to the navbar sheet's own direct `.sheet-drag-handle` and `.popup-header`, and ignored touch gestures originating inside nested card popups (`.popup-overlay`, `.popup-content`, `[role="dialog"]`, `[aria-modal="true"]`).
- **Nested `Escape` key guard**: Deferred closing the navbar sheet on `Escape` when the mounted card currently has an open nested popup.

## v1.1.1 — 2026-12-20
- **Fixed popover clickability**: Raised `.pn-root.has-popover` to `z-index: 25` so `.popover-scrim` (`z-index: 20`) no longer intercepts taps on the Active Zone Quick-Switcher or `More` popover.
- **Strict `active_when` filtering**: Active-player list and quick switcher now strictly respect `media_player.active_when` (default `"playing"`), excluding paused Sonos speakers and updating the chip label to `N playing`.
- **Cleaner mini-player pill**: Removed the redundant right-facing `>` chevron since horizontal swipe and the `N playing` chip handle switching.
- **Cleanup**: Removed a stray `_dockObserver` disconnect from `_cancelHold()`.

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
