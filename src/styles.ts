export function buildNavbarStyles(css: (strings: TemplateStringsArray, ...values: unknown[]) => unknown): unknown {
  return css`
    :host {
      display: contents;
      font-family: var(--ha-font-family-body, var(--font-family, inherit));

      /* Material 3 Expressive Surface Hierarchy (Passable Family Parity) */
      --pn-surface-low: var(--md-sys-color-surface-container-low, rgba(128, 128, 128, 0.06));
      --pn-surface: var(--md-sys-color-surface-container, var(--ha-card-background, var(--card-background-color)));
      --pn-surface-high: var(--md-sys-color-surface-container-high, var(--secondary-background-color, rgba(128, 128, 128, 0.12)));
      --pn-surface-highest: var(--md-sys-color-surface-container-highest, rgba(128, 128, 128, 0.18));
      --pn-on-surface: var(--md-sys-color-on-surface, var(--primary-text-color));
      --pn-on-surface-variant: var(--md-sys-color-on-surface-variant, var(--secondary-text-color));
      --pn-outline-variant: var(--md-sys-color-outline-variant, var(--divider-color, rgba(128, 128, 128, 0.22)));

      /* Material 3 Accent & Semantic Roles */
      --pn-primary: var(--md-sys-color-primary, var(--primary-color, #0284c7));
      --pn-on-primary: var(--md-sys-color-on-primary, var(--text-primary-color, #ffffff));
      --pn-primary-container: var(--md-sys-color-primary-container, color-mix(in srgb, var(--pn-primary) 18%, transparent));
      --pn-on-primary-container: var(--md-sys-color-on-primary-container, var(--pn-primary));
      --pn-secondary-container: var(--md-sys-color-secondary-container, color-mix(in srgb, var(--pn-primary) 14%, var(--pn-surface-high)));
      --pn-on-secondary-container: var(--md-sys-color-on-secondary-container, var(--pn-on-surface));

      --pn-danger: var(--md-sys-color-error, var(--error-color, #dc2626));
      --pn-warning: var(--warning-color, #ea580c);
      --pn-info: var(--info-color, var(--pn-primary));
      --pn-success: var(--success-color, #16a34a);

      /* Material 3 Expressive Shape Scale */
      --pn-radius-sheet: var(--md-sys-shape-corner-extra-large, 28px);
      --pn-radius-lg: var(--md-sys-shape-corner-large, 20px);
      --pn-radius-md: var(--md-sys-shape-corner-medium, 14px);
      --pn-radius-sm: var(--md-sys-shape-corner-small, 8px);
      --pn-radius-full: var(--md-sys-shape-corner-full, 9999px);

      /* Material 3 Expressive Spring Motion */
      --pn-spatial-fast: var(--md-sys-motion-expressive-spatial-fast, 350ms cubic-bezier(0.42, 1.67, 0.21, 0.9));
      --pn-spatial-default: var(--md-sys-motion-expressive-spatial-default, 500ms cubic-bezier(0.38, 1.21, 0.22, 1));
      --pn-effects-fast: var(--md-sys-motion-expressive-effects-fast, 150ms cubic-bezier(0.31, 0.94, 0.34, 1));
      --pn-effects-default: var(--md-sys-motion-expressive-effects-default, 200ms cubic-bezier(0.34, 0.8, 0.34, 1));
      --pn-focus-ring: var(--wa-focus-ring, 3px solid var(--md-sys-color-secondary, var(--pn-primary)));

      /* Glass / Shadow */
      --pn-glass-bg: color-mix(in srgb, var(--pn-surface) 82%, transparent);
      --pn-elev-shadow: 0 6px 24px rgba(0, 0, 0, 0.16), 0 1px 4px rgba(0, 0, 0, 0.08);
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    button {
      font-family: inherit;
      background: none;
      border: none;
      color: inherit;
      cursor: pointer;
      padding: 0;
      margin: 0;
      -webkit-tap-highlight-color: transparent;
    }

    button:focus-visible {
      outline: var(--pn-focus-ring);
      outline-offset: 2px;
    }

    /* ============================================================
       Outer Fixed Dock Layer (below wallpanel screensaver 9999)
       ============================================================ */
    .pn-root {
      position: fixed;
      z-index: 5;
      pointer-events: none;
      display: flex;
      gap: 8px;
    }

    .pn-root.has-popover {
      z-index: 25;
    }

    .pn-root > * {
      pointer-events: auto;
    }

    /* --- Bottom position --- */
    .pn-root.pos-bottom {
      left: 0;
      right: 0;
      bottom: 0;
      flex-direction: column;
      align-items: center;
    }

    .pn-root.pos-bottom.style-floating {
      padding: 0 10px calc(10px + env(safe-area-inset-bottom, 0px));
    }

    .pn-root.pos-bottom.style-docked {
      padding: 0;
      gap: 0;
    }

    .pn-root.pos-bottom.style-docked .accessory-row {
      padding: 0 10px 8px;
    }

    /* --- Top position --- */
    .pn-root.pos-top {
      left: 0;
      right: 0;
      top: 0;
      flex-direction: column-reverse;
      align-items: center;
    }

    .pn-root.pos-top.style-floating {
      padding: calc(10px + env(safe-area-inset-top, 0px)) 10px 0;
    }

    .pn-root.pos-top.style-docked {
      padding: 0;
      gap: 0;
    }

    /* --- Left / Right rail --- */
    .pn-root.pos-left {
      left: 0;
      top: 0;
      bottom: 0;
      flex-direction: column;
      justify-content: center;
      align-items: flex-start;
    }

    .pn-root.pos-left.style-floating {
      padding: 12px 0 12px 12px;
    }

    .pn-root.pos-left.style-docked {
      padding: 0;
      justify-content: stretch;
    }

    .pn-root.pos-right {
      right: 0;
      top: 0;
      bottom: 0;
      flex-direction: column;
      justify-content: center;
      align-items: flex-end;
    }

    .pn-root.pos-right.style-floating {
      padding: 12px 12px 12px 0;
    }

    .pn-root.pos-right.style-docked {
      padding: 0;
      justify-content: stretch;
    }

    /* ============================================================
       Dock Cluster Row (Nav segments + Standalone Buttons)
       ============================================================ */
    .dock-cluster {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      max-width: 100%;
    }

    .pos-left .dock-cluster,
    .pos-right .dock-cluster {
      flex-direction: column;
    }

    .style-docked.pos-bottom .dock-cluster,
    .style-docked.pos-top .dock-cluster {
      width: 100%;
      gap: 0;
      background: var(--pn-surface);
      border-top: 1px solid var(--pn-outline-variant);
      padding: 4px 6px calc(4px + env(safe-area-inset-bottom, 0px));
    }

    .style-docked.pos-top .dock-cluster {
      border-top: none;
      border-bottom: 1px solid var(--pn-outline-variant);
      padding: calc(4px + env(safe-area-inset-top, 0px)) 6px 4px;
    }

    .style-docked.pos-bottom.glass .dock-cluster,
    .style-docked.pos-top.glass .dock-cluster {
      background: var(--pn-glass-bg);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
    }

    .style-docked.pos-left .dock-cluster,
    .style-docked.pos-right .dock-cluster {
      height: 100%;
      justify-content: center;
      background: var(--pn-surface);
      border-right: 1px solid var(--pn-outline-variant);
      padding: 10px 4px;
      gap: 6px;
    }

    .style-docked.pos-right .dock-cluster {
      border-right: none;
      border-left: 1px solid var(--pn-outline-variant);
    }

    /* ============================================================
       Segmented Pill Container
       ============================================================ */
    .nav-segment {
      position: relative;
      display: flex;
      align-items: center;
      gap: 2px;
      padding: 5px 6px;
      border-radius: var(--pn-radius-full);
      background: var(--pn-surface);
      border: 1px solid var(--pn-outline-variant);
      box-shadow: var(--pn-elev-shadow);
      max-width: 100%;
      min-width: 0;
      overflow: hidden;
      transition: background var(--pn-effects-default), border-color var(--pn-effects-default);
    }

    .glass .nav-segment {
      background: var(--pn-glass-bg);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
    }

    .pos-left .nav-segment,
    .pos-right .nav-segment {
      flex-direction: column;
      border-radius: var(--pn-radius-sheet);
      padding: 8px 6px;
      gap: 4px;
    }

    /* Docked mode flattens segments into a seamless bar with hairline dividers */
    .style-docked .nav-segment {
      background: transparent;
      border: none;
      box-shadow: none;
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
      border-radius: 0;
      padding: 0 2px;
      flex: 1 1 auto;
      justify-content: space-around;
    }

    .style-docked.pos-left .nav-segment,
    .style-docked.pos-right .nav-segment {
      flex: 0 0 auto;
      padding: 2px 0;
    }

    .segment-divider {
      flex-shrink: 0;
      background: var(--pn-outline-variant);
      width: 1px;
      height: 28px;
      margin: 0 4px;
    }

    .pos-left .segment-divider,
    .pos-right .segment-divider {
      width: 32px;
      height: 1px;
      margin: 4px 0;
    }

    /* ============================================================
       Individual Navigation Item (M3 Expressive Pill Indicator)
       ============================================================ */
    .nav-item {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      min-width: 56px;
      min-height: 48px;
      padding: 4px 6px;
      border-radius: var(--pn-radius-full);
      color: var(--pn-on-surface-variant);
      overflow: hidden;
      flex-shrink: 0;
      transition: color var(--pn-effects-fast), transform var(--pn-spatial-fast);
    }

    .pos-left .nav-item,
    .pos-right .nav-item {
      width: 64px;
      min-width: 64px;
      min-height: 52px;
      padding: 6px 4px;
      border-radius: var(--pn-radius-lg);
    }

    .nav-item:hover {
      color: var(--pn-on-surface);
    }

    .nav-item:active {
      transform: scale(0.94);
    }

    .nav-item.active {
      color: var(--pn-on-primary-container);
    }

    .nav-pill-indicator {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 48px;
      height: 28px;
      border-radius: var(--pn-radius-full);
      background: transparent;
      transition:
        background var(--pn-effects-default),
        width var(--pn-spatial-fast),
        transform var(--pn-spatial-fast);
    }

    .nav-item.active .nav-pill-indicator {
      width: 52px;
      background: var(--pn-primary-container);
    }

    .nav-item:hover:not(.active) .nav-pill-indicator {
      background: color-mix(in srgb, var(--pn-on-surface) 8%, transparent);
    }

    .nav-item ha-icon {
      --mdc-icon-size: 20px;
      display: flex;
    }

    .nav-label {
      font-size: 11px;
      line-height: 1.15;
      font-weight: 600;
      max-width: 64px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      letter-spacing: 0.01em;
    }

    .nav-item.no-label .nav-pill-indicator {
      height: 36px;
    }

    /* ============================================================
       Standalone Segmented Buttons (e.g., Open 3D Model FAB)
       ============================================================ */
    .standalone-btn {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      min-width: 52px;
      height: 52px;
      padding: 0 14px;
      border-radius: var(--pn-radius-full);
      border: 1px solid var(--pn-outline-variant);
      box-shadow: var(--pn-elev-shadow);
      background: var(--pn-surface);
      color: var(--pn-on-surface);
      font-size: 12px;
      font-weight: 600;
      overflow: hidden;
      flex-shrink: 0;
      transition:
        transform var(--pn-spatial-fast),
        border-radius var(--pn-spatial-fast),
        background var(--pn-effects-fast),
        color var(--pn-effects-fast);
    }

    .standalone-btn.icon-only {
      width: 52px;
      padding: 0;
    }

    .standalone-btn.variant-tonal {
      background: var(--pn-secondary-container);
      color: var(--pn-on-secondary-container);
      border-color: color-mix(in srgb, var(--pn-primary) 26%, transparent);
    }

    .standalone-btn.variant-primary {
      background: var(--pn-primary);
      color: var(--pn-on-primary);
      border-color: transparent;
    }

    .glass .standalone-btn.variant-surface {
      background: var(--pn-glass-bg);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
    }

    .style-docked .standalone-btn {
      box-shadow: none;
      height: 44px;
      min-width: 44px;
    }

    .style-docked .standalone-btn.icon-only {
      width: 44px;
    }

    .standalone-btn:active {
      transform: scale(0.93);
      border-radius: var(--pn-radius-lg);
    }

    .standalone-btn ha-icon {
      --mdc-icon-size: 20px;
      display: flex;
    }

    .standalone-group {
      display: flex;
      align-items: center;
      gap: 2px;
      padding: 5px 6px;
      border-radius: var(--pn-radius-full);
      background: var(--pn-surface);
      border: 1px solid var(--pn-outline-variant);
      box-shadow: var(--pn-elev-shadow);
    }

    .glass .standalone-group {
      background: var(--pn-glass-bg);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
    }

    .pos-left .standalone-group,
    .pos-right .standalone-group {
      flex-direction: column;
      border-radius: var(--pn-radius-sheet);
      padding: 6px;
    }

    .standalone-group .standalone-btn {
      box-shadow: none;
      border: none;
      height: 44px;
      min-width: 44px;
    }

    .standalone-group .standalone-btn.icon-only {
      width: 44px;
    }

    /* ============================================================
       Severity Badges
       ============================================================ */
    .badge-dot {
      position: absolute;
      top: 1px;
      right: 4px;
      min-width: 10px;
      height: 10px;
      padding: 0 3px;
      border-radius: var(--pn-radius-full);
      border: 1.5px solid var(--pn-surface);
      background: var(--pn-primary);
      color: var(--pn-on-primary);
      font-size: 10px;
      line-height: 1;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      pointer-events: none;
    }

    .badge-dot.has-text {
      top: -2px;
      right: 0;
      min-width: 16px;
      height: 16px;
      padding: 0 4px;
    }

    .badge-dot.sev-danger {
      background: var(--pn-danger);
      color: #ffffff;
    }

    .badge-dot.sev-warning {
      background: var(--pn-warning);
      color: #ffffff;
    }

    .badge-dot.sev-info,
    .badge-dot.sev-primary {
      background: var(--pn-info);
      color: #ffffff;
    }

    .badge-dot.sev-success {
      background: var(--pn-success);
      color: #ffffff;
    }

    .badge-dot.pulse {
      animation: pnPulse 1.8s ease-in-out infinite;
    }

    @keyframes pnPulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.18); }
    }

    /* ============================================================
       Detached Accessory Row (Mini-Player Pill + Quick-Sheet Icons)
       ============================================================ */
    .accessory-row {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 100%;
      max-width: min(520px, calc(100vw - 20px));
    }

    .media-pill {
      position: relative;
      flex: 1 1 auto;
      min-width: 0;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 8px 6px 6px;
      min-height: 48px;
      border-radius: var(--pn-radius-full);
      background: var(--mp-surface, var(--pn-surface));
      color: var(--mp-on-bg, var(--pn-on-surface));
      border: 1px solid var(--mp-outline, var(--pn-outline-variant));
      box-shadow: var(--pn-elev-shadow);
      overflow: hidden;
      cursor: pointer;
      transition:
        background var(--pn-effects-default),
        color var(--pn-effects-default),
        border-color var(--pn-effects-default),
        transform var(--pn-spatial-fast);
    }

    .glass .media-pill:not(.has-art-palette) {
      background: var(--pn-glass-bg);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
    }

    .media-pill.quick-launch {
      flex: 0 1 auto;
      padding: 6px 14px 6px 8px;
      min-height: 46px;
    }

    .media-pill:active {
      transform: scale(0.98);
    }

    .media-thumb {
      width: 36px;
      height: 36px;
      border-radius: var(--pn-radius-full);
      overflow: hidden;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--mp-primary-container, var(--pn-primary-container));
      color: var(--mp-accent, var(--pn-on-primary-container));
    }

    .media-thumb img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .media-thumb ha-icon {
      --mdc-icon-size: 18px;
    }

    .media-meta {
      flex: 1 1 auto;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 1px;
    }

    .media-title {
      font-size: 12px;
      line-height: 1.2;
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .media-sub {
      font-size: 11px;
      line-height: 1.2;
      color: var(--mp-on-muted, var(--pn-on-surface-variant));
      display: flex;
      align-items: center;
      gap: 5px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .zone-chip {
      font-size: 10px;
      font-weight: 700;
      padding: 1px 6px;
      border-radius: var(--pn-radius-full);
      background: var(--mp-primary-container, var(--pn-primary-container));
      color: var(--mp-accent, var(--pn-on-primary-container));
      flex-shrink: 0;
      display: inline-flex;
      align-items: center;
      gap: 2px;
      transition: transform var(--pn-spatial-fast), background var(--pn-effects-fast);
    }

    button.zone-chip:active {
      transform: scale(0.92);
    }

    .media-dots {
      display: flex;
      align-items: center;
      gap: 3px;
      margin-top: 2px;
    }

    .media-dot {
      width: 4px;
      height: 4px;
      border-radius: 9999px;
      background: color-mix(in srgb, var(--mp-on-muted, var(--pn-on-surface-variant)) 42%, transparent);
      transition: width var(--pn-spatial-fast), background var(--pn-effects-fast);
    }

    .media-dot.active {
      width: 12px;
      background: var(--mp-accent, var(--pn-primary));
    }

    /* ============================================================
       Perpendicular Popovers (More Navbar Expansion & Zone Switcher)
       ============================================================ */
    .popover-scrim {
      position: fixed;
      inset: 0;
      z-index: 20;
      background: transparent;
    }

    .more-popover {
      position: absolute;
      z-index: 25;
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 8px 6px;
      border-radius: var(--pn-radius-sheet);
      background: var(--pn-surface);
      border: 1px solid var(--pn-outline-variant);
      box-shadow: var(--pn-elev-shadow);
      max-height: calc(100dvh - 180px);
      overflow-y: auto;
      transform-origin: bottom right;
      animation: pnPopoverIn 240ms cubic-bezier(0.38, 1.21, 0.22, 1);
    }

    .glass .more-popover {
      background: var(--pn-glass-bg);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
    }

    .pos-bottom .more-popover {
      bottom: calc(100% + 10px);
      right: 0;
      flex-direction: column;
      transform-origin: bottom right;
    }

    .pos-top .more-popover {
      top: calc(100% + 10px);
      right: 0;
      flex-direction: column;
      transform-origin: top right;
    }

    .pos-left .more-popover {
      left: calc(100% + 10px);
      bottom: 0;
      flex-direction: row;
      transform-origin: bottom left;
    }

    .pos-right .more-popover {
      right: calc(100% + 10px);
      bottom: 0;
      flex-direction: row;
      transform-origin: bottom right;
    }

    .more-popover .nav-item {
      width: 68px;
      min-width: 68px;
      min-height: 52px;
      padding: 6px 4px;
      border-radius: var(--pn-radius-lg);
    }

    @keyframes pnPopoverIn {
      from { opacity: 0; transform: scale(0.86) translateY(8px); }
      to { opacity: 1; transform: scale(1) translateY(0); }
    }

    .zone-popover {
      position: absolute;
      z-index: 25;
      left: 0;
      right: 0;
      bottom: calc(100% + 10px);
      padding: 8px;
      border-radius: var(--pn-radius-sheet);
      background: var(--mp-surface, var(--pn-surface));
      color: var(--mp-on-bg, var(--pn-on-surface));
      border: 1px solid var(--mp-outline, var(--pn-outline-variant));
      box-shadow: var(--pn-elev-shadow);
      display: flex;
      flex-direction: column;
      gap: 4px;
      max-height: 280px;
      overflow-y: auto;
      transform-origin: bottom center;
      animation: pnPopoverIn 240ms cubic-bezier(0.38, 1.21, 0.22, 1);
    }

    .glass .zone-popover:not(.has-art-palette) {
      background: var(--pn-glass-bg);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
    }

    .zone-popover-row {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 7px 8px;
      border-radius: var(--pn-radius-lg);
      text-align: left;
      transition: background var(--pn-effects-fast), transform var(--pn-spatial-fast);
    }

    .zone-popover-row:hover {
      background: color-mix(in srgb, currentColor 8%, transparent);
    }

    .zone-popover-row.active {
      background: var(--mp-primary-container, var(--pn-primary-container));
      color: var(--mp-on-primary-container, var(--pn-on-primary-container));
    }

    .zone-popover-thumb {
      width: 34px;
      height: 34px;
      border-radius: 10px;
      overflow: hidden;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      background: color-mix(in srgb, currentColor 12%, transparent);
    }

    .zone-popover-thumb img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .zone-popover-meta {
      flex: 1 1 auto;
      min-width: 0;
      display: flex;
      flex-direction: column;
    }

    .zone-popover-name {
      font-size: 12px;
      font-weight: 700;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .zone-popover-track {
      font-size: 11px;
      opacity: 0.78;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .media-ctrls {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      flex-shrink: 0;
    }

    .media-ctrl-btn {
      width: 34px;
      height: 34px;
      border-radius: var(--pn-radius-full);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      color: var(--mp-on-muted, var(--pn-on-surface-variant));
      transition: background var(--pn-effects-fast), transform var(--pn-spatial-fast);
    }

    .media-ctrl-btn.primary {
      background: var(--mp-primary-container, var(--pn-primary-container));
      color: var(--mp-accent, var(--pn-on-primary-container));
    }

    .media-ctrl-btn:hover {
      background: color-mix(in srgb, currentColor 12%, transparent);
    }

    .media-ctrl-btn:active {
      transform: scale(0.9);
    }

    .media-ctrl-btn ha-icon {
      --mdc-icon-size: 18px;
      display: flex;
    }

    .media-progress-bar {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 2px;
      background: color-mix(in srgb, var(--mp-on-bg, var(--pn-on-surface)) 12%, transparent);
      pointer-events: none;
    }

    .media-progress-fill {
      height: 100%;
      background: var(--mp-accent, var(--pn-primary));
      transition: width 300ms linear;
    }

    .accessory-btn {
      position: relative;
      width: 46px;
      height: 46px;
      border-radius: var(--pn-radius-full);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      background: var(--pn-surface);
      color: var(--pn-on-surface);
      border: 1px solid var(--pn-outline-variant);
      box-shadow: var(--pn-elev-shadow);
      transition: transform var(--pn-spatial-fast), background var(--pn-effects-fast);
    }

    .glass .accessory-btn {
      background: var(--pn-glass-bg);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
    }

    .accessory-btn:active {
      transform: scale(0.92);
    }

    .accessory-btn ha-icon {
      --mdc-icon-size: 20px;
      display: flex;
    }

    .accessory-btn .badge-dot {
      top: 0;
      right: 0;
    }

    /* ============================================================
       Native M3 Expressive Bottom Sheet (Zero-Scroll Media & Cards)
       ============================================================ */
    .popup-backdrop {
      position: fixed;
      inset: 0;
      z-index: 90;
      background: rgba(0, 0, 0, 0.52);
      display: flex;
      align-items: flex-end;
      justify-content: center;
      animation: pnFadeIn 180ms ease-out;
    }

    @media (min-width: 768px) {
      .popup-backdrop {
        align-items: center;
        padding: 20px;
      }
    }

    @keyframes pnFadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes pnSlideUp {
      from { transform: translateY(48px); opacity: 0.75; }
      to { transform: translateY(0); opacity: 1; }
    }

    .popup-sheet {
      width: 100%;
      max-width: 560px;
      max-height: min(88dvh, 720px);
      background: var(--mp-bg, var(--pn-surface));
      color: var(--mp-on-bg, var(--pn-on-surface));
      border-radius: var(--pn-radius-sheet) var(--pn-radius-sheet) 0 0;
      border: 1px solid var(--mp-outline, var(--pn-outline-variant));
      border-bottom: none;
      box-shadow: 0 -10px 40px rgba(0, 0, 0, 0.32);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      padding-bottom: env(safe-area-inset-bottom, 0px);
      animation: pnSlideUp 280ms cubic-bezier(0.32, 1.15, 0.3, 1);
    }

    .popup-sheet.fill-height {
      height: 100dvh;
      max-height: 100dvh;
      max-width: 100%;
      border-radius: 0;
      border: none;
      padding-top: env(safe-area-inset-top, 0px);
    }

    @media (min-width: 768px) {
      .popup-sheet {
        max-width: 680px;
        border-radius: var(--pn-radius-sheet);
        border-bottom: 1px solid var(--mp-outline, var(--pn-outline-variant));
      }
      .popup-sheet.fill-height {
        max-width: min(92vw, 960px);
        height: min(90dvh, 860px);
        max-height: calc(100dvh - 40px);
        border-radius: var(--pn-radius-sheet);
        border: 1px solid var(--mp-outline, var(--pn-outline-variant));
        padding-top: 0;
      }
    }

    .sheet-drag-handle {
      width: 100%;
      display: flex;
      justify-content: center;
      padding: 8px 0 4px;
      flex-shrink: 0;
      touch-action: none;
    }

    .sheet-drag-handle::after {
      content: "";
      width: 36px;
      height: 4px;
      border-radius: var(--pn-radius-full);
      background: currentColor;
      opacity: 0.28;
    }

    .popup-header {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 4px 14px 10px;
      border-bottom: 1px solid var(--mp-outline, var(--pn-outline-variant));
      flex-shrink: 0;
      touch-action: none;
    }

    .close-button {
      width: 38px;
      height: 38px;
      border-radius: var(--pn-radius-full);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      background: var(--mp-surface-high, var(--pn-surface-high));
      color: var(--mp-on-bg, var(--pn-on-surface));
      transition: background var(--pn-effects-fast), transform var(--pn-spatial-fast);
    }

    .close-button:hover {
      background: var(--mp-surface-highest, var(--pn-surface-highest));
    }

    .close-button:active {
      transform: scale(0.92);
    }

    .close-button ha-icon {
      --mdc-icon-size: 20px;
      display: flex;
    }

    .popup-title-stack {
      flex: 1 1 auto;
      min-width: 0;
    }

    .popup-title-stack h3 {
      margin: 0;
      font-size: 16px;
      line-height: 1.25;
      font-weight: 700;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .popup-subtitle {
      font-size: 12px;
      color: var(--mp-on-muted, var(--pn-on-surface-variant));
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .popup-header-action {
      height: 34px;
      padding: 0 12px;
      border-radius: var(--pn-radius-full);
      background: var(--mp-primary-container, var(--pn-primary-container));
      color: var(--mp-accent, var(--pn-on-primary-container));
      font-size: 12px;
      font-weight: 600;
      flex-shrink: 0;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    .popup-body {
      flex: 1 1 auto;
      min-height: 0;
      overflow-y: auto;
      padding: 12px 14px 16px;
      overscroll-behavior: contain;
    }

    .popup-body.fill-height {
      padding: 0;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    .sheet-card-mount {
      width: 100%;
      flex: 1 1 auto;
      min-height: 0;
      display: flex;
      flex-direction: column;
    }

    .sheet-card-mount > * {
      width: 100%;
      flex: 1 1 auto;
      min-height: 0;
    }

    /* More Routes Sheet Grid */
    .more-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
    }

    .more-tile {
      position: relative;
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px;
      border-radius: var(--pn-radius-lg);
      background: var(--pn-surface-high);
      border: 1px solid var(--pn-outline-variant);
      color: var(--pn-on-surface);
      text-align: left;
      transition: transform var(--pn-spatial-fast), background var(--pn-effects-fast);
    }

    .more-tile.active {
      background: var(--pn-primary-container);
      color: var(--pn-on-primary-container);
      border-color: color-mix(in srgb, var(--pn-primary) 35%, transparent);
    }

    .more-tile:active {
      transform: scale(0.96);
    }

    .more-tile ha-icon {
      --mdc-icon-size: 22px;
      flex-shrink: 0;
    }

    .more-tile-label {
      font-size: 14px;
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    /* Narrow Screen Safety */
    @media (max-width: 360px) {
      .nav-item {
        min-width: 48px;
        padding: 4px 4px;
      }

      .standalone-btn {
        padding: 0 11px;
      }
    }

    /* Reduced Motion Accessibility */
    @media (prefers-reduced-motion: reduce) {
      *,
      *::before,
      *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
      }
    }
  `;
}
