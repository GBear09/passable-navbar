import { HomeAssistant, NavbarMetrics, PassableNavbarConfig } from "./types";

/* eslint-disable @typescript-eslint/no-explicit-any */

interface HuiRootElement extends HTMLElement {
  lovelace?: {
    config?: Record<string, unknown> & { passable_navbar?: PassableNavbarConfig };
    editMode?: boolean;
  };
  hass?: HomeAssistant;
  __passableNavbarGlobalActive?: boolean;
}

declare global {
  interface Window {
    __passableNavbarGlobalStarted?: boolean;
  }
}

function getHuiRoot(): HuiRootElement | null {
  try {
    const ha = document.querySelector("home-assistant");
    const main = ha?.shadowRoot?.querySelector("home-assistant-main");
    const resolver = main?.shadowRoot?.querySelector("partial-panel-resolver");
    const lovelace = resolver?.querySelector("ha-panel-lovelace");
    const root = lovelace?.shadowRoot?.querySelector("hui-root") as HuiRootElement | null;
    return root || null;
  } catch {
    return null;
  }
}

function getHaHass(): HomeAssistant | undefined {
  try {
    const ha = document.querySelector("home-assistant") as (HTMLElement & { hass?: HomeAssistant }) | null;
    return ha?.hass;
  } catch {
    return undefined;
  }
}

function getCurrentViewSlug(): string {
  const parts = window.location.pathname.split("/").filter(Boolean);
  return parts.length >= 2 ? parts[parts.length - 1].toLowerCase() : "";
}

function applyAutoPadding(root: HuiRootElement, metrics: NavbarMetrics | null): void {
  const sr = root.shadowRoot;
  if (!sr) return;
  let styleEl = sr.querySelector("#passable-navbar-padding") as HTMLStyleElement | null;

  if (!metrics) {
    styleEl?.remove();
    return;
  }

  if (!styleEl) {
    styleEl = document.createElement("style");
    styleEl.id = "passable-navbar-padding";
    sr.appendChild(styleEl);
  }

  const rules: string[] = [];
  if (metrics.position === "bottom" && metrics.bottomPx > 0) {
    rules.push(`padding-bottom: calc(${metrics.bottomPx}px + env(safe-area-inset-bottom, 0px)) !important;`);
  } else if (metrics.position === "top" && metrics.topPx > 0) {
    rules.push(`padding-top: calc(${metrics.topPx}px + env(safe-area-inset-top, 0px)) !important;`);
  } else if (metrics.position === "left" && metrics.railPx > 0) {
    rules.push(`padding-left: ${metrics.railPx}px !important;`);
  } else if (metrics.position === "right" && metrics.railPx > 0) {
    rules.push(`padding-right: ${metrics.railPx}px !important;`);
  }

  styleEl.textContent = rules.length
    ? `#view, hui-view-container { ${rules.join(" ")} box-sizing: border-box !important; }`
    : "";
}

export function startGlobalNavbarController(): void {
  if (typeof window === "undefined" || window.__passableNavbarGlobalStarted) return;
  window.__passableNavbarGlobalStarted = true;

  let activeRoot: HuiRootElement | null = null;
  let shellEl: (HTMLElement & { hass?: HomeAssistant; config?: PassableNavbarConfig; activePath?: string }) | null = null;
  let lastConfigRef: PassableNavbarConfig | undefined;
  let lastHassRef: HomeAssistant | undefined;
  let lastPath = "";
  let lastEditMode: boolean | undefined;

  const unmount = () => {
    if (activeRoot) {
      activeRoot.__passableNavbarGlobalActive = false;
      applyAutoPadding(activeRoot, null);
    }
    if (shellEl && shellEl.parentNode) {
      shellEl.parentNode.removeChild(shellEl);
    }
    shellEl = null;
    activeRoot = null;
    lastConfigRef = undefined;
    lastEditMode = undefined;
  };

  const sync = () => {
    const root = getHuiRoot();
    if (!root || !root.shadowRoot) {
      if (shellEl) unmount();
      return;
    }

    const cfg = root.lovelace?.config?.passable_navbar;
    if (!cfg || cfg.enabled === false) {
      if (activeRoot === root || shellEl) unmount();
      return;
    }

    const hass = root.hass || getHaHass();
    const editMode = !!root.lovelace?.editMode;
    const hideInEdit = cfg.hide_in_edit_mode !== false;
    const slug = getCurrentViewSlug();
    const excluded = Array.isArray(cfg.exclude_views) && cfg.exclude_views.some((v) => String(v).toLowerCase() === slug);

    root.__passableNavbarGlobalActive = true;

    if ((hideInEdit && editMode) || excluded) {
      if (shellEl) shellEl.style.display = "none";
      applyAutoPadding(root, null);
      lastEditMode = editMode;
      return;
    }

    if (activeRoot !== root || !shellEl || !root.shadowRoot.contains(shellEl)) {
      if (shellEl && shellEl.parentNode) shellEl.parentNode.removeChild(shellEl);
      activeRoot = root;
      const el = document.createElement("passable-navbar-shell") as HTMLElement & {
        hass?: HomeAssistant;
        config?: PassableNavbarConfig;
        activePath?: string;
      };
      el.addEventListener("passable-navbar-metrics", (ev: Event) => {
        const metrics = (ev as CustomEvent<NavbarMetrics>).detail;
        if (activeRoot) applyAutoPadding(activeRoot, metrics);
      });
      root.shadowRoot.appendChild(el);
      shellEl = el;
      lastConfigRef = undefined;
      lastHassRef = undefined;
      lastPath = "";
    }

    shellEl.style.display = "";

    const path = window.location.pathname;
    if (cfg !== lastConfigRef) {
      shellEl.config = cfg;
      lastConfigRef = cfg;
    }
    if (path !== lastPath) {
      shellEl.activePath = path;
      lastPath = path;
    }
    if (hass && (hass !== lastHassRef || editMode !== lastEditMode)) {
      shellEl.hass = hass;
      lastHassRef = hass;
      lastEditMode = editMode;
    }
  };

  window.addEventListener("location-changed", () => setTimeout(sync, 40));
  window.addEventListener("popstate", () => setTimeout(sync, 40));
  window.addEventListener("ll-rebuild", () => setTimeout(sync, 60));

  // Lightweight polling loop catches hass, editMode, and SPA panel swaps cleanly
  window.setInterval(sync, 450);
  sync();
}
