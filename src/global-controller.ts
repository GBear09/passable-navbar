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

function findActiveViewElement(root: HuiRootElement): HTMLElement | null {
  try {
    const viewWrap = root.shadowRoot?.querySelector("#view");
    if (!viewWrap) return null;
    const container =
      viewWrap.querySelector("hui-view-container") ||
      viewWrap.querySelector("hui-view") ||
      viewWrap.firstElementChild;
    if (!container) return null;
    const innerView =
      container.shadowRoot?.querySelector("hui-view") ||
      container.querySelector("hui-view") ||
      container;
    const layoutEl =
      innerView.shadowRoot?.querySelector("hui-sections-view, hui-masonry-view, hui-sidebar-view, hui-panel-view") ||
      innerView.querySelector("hui-sections-view, hui-masonry-view, hui-sidebar-view, hui-panel-view");
    return (layoutEl || innerView) as HTMLElement;
  } catch {
    return null;
  }
}

function clearViewSpacer(el: HTMLElement | null): void {
  if (!el) return;
  try {
    el.shadowRoot?.querySelector("#passable-navbar-view-spacer")?.remove();
    if (el.dataset.pnPadded) {
      el.style.paddingBottom = "";
      delete el.dataset.pnPadded;
    }
  } catch {
    // ignore detached nodes
  }
}

function applyAutoPadding(
  root: HuiRootElement,
  metrics: NavbarMetrics | null,
  prevViewEl: HTMLElement | null
): HTMLElement | null {
  const sr = root.shadowRoot;
  if (!sr) return null;
  let styleEl = sr.querySelector("#passable-navbar-padding") as HTMLStyleElement | null;

  if (!metrics) {
    styleEl?.remove();
    clearViewSpacer(prevViewEl);
    root.style.removeProperty("--passable-navbar-bottom-offset");
    return null;
  }

  if (!styleEl) {
    styleEl = document.createElement("style");
    styleEl.id = "passable-navbar-padding";
    sr.appendChild(styleEl);
  }

  const rules: string[] = [];
  if (metrics.position === "top" && metrics.topPx > 0) {
    rules.push(`padding-top: ${metrics.topPx}px !important;`);
  } else if (metrics.position === "left" && metrics.railPx > 0) {
    rules.push(`padding-left: ${metrics.railPx}px !important;`);
  } else if (metrics.position === "right" && metrics.railPx > 0) {
    rules.push(`padding-right: ${metrics.railPx}px !important;`);
  }

  if (metrics.position === "bottom" && metrics.bottomPx > 0) {
    // Apply directly on the active view layout element so scrolling works reliably in iOS WKWebView & HA Sections
    const px = `${metrics.bottomPx}px`;
    root.style.setProperty("--passable-navbar-bottom-offset", px);
    styleEl.textContent = `#view, hui-view-container { box-sizing: border-box !important; }`;

    const activeView = findActiveViewElement(root);
    if (prevViewEl && prevViewEl !== activeView) {
      clearViewSpacer(prevViewEl);
    }
    if (activeView) {
      if (activeView.shadowRoot) {
        let spacer = activeView.shadowRoot.querySelector("#passable-navbar-view-spacer") as HTMLStyleElement | null;
        if (!spacer) {
          spacer = document.createElement("style");
          spacer.id = "passable-navbar-view-spacer";
          activeView.shadowRoot.appendChild(spacer);
        }
        spacer.textContent = `:host { padding-bottom: ${px} !important; box-sizing: border-box !important; }`;
      } else {
        activeView.style.paddingBottom = px;
        activeView.dataset.pnPadded = "1";
      }
    }
    return activeView;
  }

  clearViewSpacer(prevViewEl);
  root.style.removeProperty("--passable-navbar-bottom-offset");
  styleEl.textContent = rules.length
    ? `#view, hui-view-container { ${rules.join(" ")} box-sizing: border-box !important; }`
    : "";
  return null;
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
  let lastMetrics: NavbarMetrics | null = null;
  let lastViewEl: HTMLElement | null = null;

  const unmount = () => {
    if (activeRoot) {
      activeRoot.__passableNavbarGlobalActive = false;
      applyAutoPadding(activeRoot, null, lastViewEl);
    }
    if (shellEl && shellEl.parentNode) {
      shellEl.parentNode.removeChild(shellEl);
    }
    shellEl = null;
    activeRoot = null;
    lastConfigRef = undefined;
    lastEditMode = undefined;
    lastMetrics = null;
    lastViewEl = null;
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
      lastViewEl = applyAutoPadding(root, null, lastViewEl);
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
        lastMetrics = metrics;
        if (activeRoot) {
          lastViewEl = applyAutoPadding(activeRoot, metrics, lastViewEl);
        }
      });
      root.shadowRoot.appendChild(el);
      shellEl = el;
      lastConfigRef = undefined;
      lastHassRef = undefined;
      lastPath = "";
      lastViewEl = null;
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
    // Re-apply bottom spacer whenever HA swaps the inner view element
    if (lastMetrics && activeRoot) {
      lastViewEl = applyAutoPadding(activeRoot, lastMetrics, lastViewEl);
    }
  };

  window.addEventListener("location-changed", () => {
    setTimeout(sync, 60);
    setTimeout(sync, 260);
  });
  window.addEventListener("popstate", () => {
    setTimeout(sync, 60);
    setTimeout(sync, 260);
  });
  window.addEventListener("ll-rebuild", () => setTimeout(sync, 80));

  // Lightweight polling loop catches hass, editMode, and SPA panel swaps cleanly
  window.setInterval(sync, 450);
  sync();
}
