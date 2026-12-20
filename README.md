# Passable Navbar (`v1.1.1`)

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-orange.svg)](https://github.com/hacs/default)
[![version](https://img.shields.io/badge/version-v1.1.1-blue.svg)](https://github.com/GBear09/passable-navbar/releases)
[![license](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

A **Material 3 Expressive (M3E)** hybrid **Global + Card** navigation bar for Home Assistant — built as the unified shell for the Passable dashboard card family.

## Why Hybrid?
- **Global Mode (`passable_navbar:` at top of dashboard YAML)**: Mounts **once** inside `hui-root` (just like `kiosk_mode:` and `wallpanel:`) for zero-flicker transitions across every view—no `decluttering-card` needed, automatically hides in Edit Mode, and layers beneath `wallpanel` screensavers.
- **Card Mode (`custom:passable-navbar-card`)**: Full Lovelace card wrapper with Visual UI Editor (`getConfigElement()`) and `getGridOptions()` for single-view testing or traditional placement. Automatically suppresses duplicates when Global Mode is active on the same dashboard.

## Features
- **Material 3 Expressive Design**: Local Home Assistant `LitElement` extraction (zero CDN imports), `--md-sys-color-surface-container*`, `--md-sys-motion-expressive*` spring curves, M3 pill active indicator, `<ha-ripple>`, light/dark theme safety, and `prefers-reduced-motion`.
- **Float or Dock + Any Edge**: `style: floating | docked` across `position: bottom | left | right | top`.
- **Segmented Pills & Standalone Buttons**: Use `segment_break: true` on any route to split the bar into separate M3E pills (gap in floating mode, hairline divider in docked mode). Add `standalone_buttons` (leading or trailing, individual FABs or grouped pills) for actions like **Open 3D Model**.
- **Unified User & Breakpoint Profiles**: One config adapts automatically for phones, desktops, and wall panels (e.g., `Kitchen Control Panel` left rail routing `Home → /dashboard-home/overview-alt` with no mini-player).
- **Declarative Per-Route Severity Badges**: Independent `danger` / `warning` / `info` / `success` / `primary` rules (`state_in`, `state_not_in`, `above`, `below`, `regex`, `all` / `any`, `count_entity`, `pulse`) plus `More` overflow badge aggregation.
- **Smart Mini-Player Pill & Zero-Scroll Media Sheet**: Shared speaker list with `<speaker>_ma` auto-discovery, dynamic album-art color extraction, live progress hairline, swipe/cycle zone switching, `idle_mode: quick_launch | default_player | hide`, and a native M3E bottom sheet (`min(90dvh, 740px)`) embedding `<passable-media-player-card>` (`layout: hub`, `mode: in-card`, `height: 100%`) with zero outer scrolling.
- **Native Passable Quick-Sheets (`sheet_card`)**: Open `<passable-notification-center-card>`, `<passable-home-broadcast-card>`, `<passable-controls-card>`, or any card inside the native M3E sheet without `browser_mod.popup`. Automatically honors `browser_mod.close_popup` events so `auto_close_when_empty` and `close_on_send` continue to work.

## Installation (HACS)
1. Open **HACS → Frontend → Custom repositories**.
2. Add `https://github.com/GBear09/passable-navbar` with category **Dashboard**.
3. Install **Passable Navbar** and refresh your browser.

## Global Configuration Example (`passable_navbar:`)
Add a top-level `passable_navbar:` key alongside `kiosk_mode:` or `wallpanel:` in your dashboard's Raw Configuration Editor:

```yaml
passable_navbar:
  style: floating        # floating | docked
  position: bottom       # bottom | left | right | top
  glass: true
  mobile_max_routes: 5   # 5 primary + More sheet on phones
  exclude_views:
    - archive
  routes:
    - id: home
      label: Home
      icon: mdi:home
      url: /dashboard-home
    - id: areas
      label: Areas
      icon: mdi:view-dashboard
      url: /dashboard-home/areas
      match_paths:
        - /dashboard-home/living-room
        - /dashboard-home/kitchen
    - id: appliances
      label: Appliances
      icon: mdi:fridge
      url: /dashboard-home/appliances
      badge_rules:
        - entity: sensor.dt507030_water_filter_status
          regex: "expired|fault|missing"
          severity: danger
          pulse: true
        - entity: sensor.dt507030_water_filter_status
          regex: "replace"
          severity: warning
        - entity: vacuum.roborock_q_revo
          state_in: [cleaning, segment_cleaning, zoned_cleaning, returning]
          severity: info
    - id: cameras
      label: Cameras
      icon: mdi:cctv
      url: /dashboard-home/cameras
    - id: climate
      label: Climate
      icon: mdi:home-thermometer
      url: /dashboard-home/comfort
    - id: power
      label: Power
      icon: mdi:power-plug
      url: /dashboard-home/power-usage
      segment_break: true
      match_paths:
        - /dashboard-home/home-battery
        - /dashboard-home/solar-stats
    - id: settings
      label: Settings
      icon: mdi:cog
      url: /dashboard-home/settings-and-controls
  standalone_buttons:
    - id: model_3d
      icon: mdi:cube-outline
      label: 3D
      tooltip: Open 3D Home Model
      placement: trailing
      variant: tonal
      show_on: desktop
      tap_action:
        action: navigate
        navigation_path: /dashboard-home/3d-model
  media_player:
    idle_mode: quick_launch
    quick_launch_label: Music
    show_on: mobile
    default_entity: media_player.kitchen
    use_art_colors: true
    players:
      - entity_id: media_player.kitchen
        name: Kitchen
      - entity_id: media_player.living_room
        name: Living Room
  accessory_actions:
    - id: notifications
      icon: mdi:bell-outline
      active_icon: mdi:bell-badge
      count_entity: sensor.active_home_notifications
      badge_rules:
        - entity: sensor.active_home_notification_severity
          state: critical
          severity: danger
          pulse: true
        - entity: sensor.active_home_notification_severity
          state: high
          severity: warning
        - entity: sensor.active_home_notifications
          above: 0
          severity: primary
      tap_action:
        action: sheet_card
        title: Notification Center
        card:
          type: custom:passable-notification-center-card
          show_header: false
          auto_close_when_empty: true
    - id: broadcast
      icon: mdi:broadcast
      tap_action:
        action: sheet_card
        title: Home Broadcast
        card:
          type: custom:passable-home-broadcast-card
          script: script.intelligent_announcement
          speaker_label: Speaker
          show_header: false
  profiles:
    - name: Desktop
      min_width: 768
      mobile_max_routes: 0
    - name: Wall Panel
      users: ["95c8ce632c754207a30e26844b540e23"]
      position: left
      style: floating
      glass: false
      mobile_max_routes: 0
      auto_padding:
        enabled: true
        rail_px: 92
      media_player:
        enabled: false
      accessory_actions: []
      route_overrides:
        home:
          url: /dashboard-home/overview-alt
```

## Development
```bash
npm install
npm run verify   # tsc --noEmit && node scripts/build.mjs
```

## License
Distributed under the MIT License. See [`LICENSE`](LICENSE).
