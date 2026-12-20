import { HomeAssistant, NavbarAction, SheetCardAction } from "./types";

export function navigateToPath(path: string): void {
  if (!path) return;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (window.location.pathname === normalized) return;
  window.history.pushState(null, "", normalized);
  window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
}

export function executeNavbarAction(
  hostEl: HTMLElement,
  hass: HomeAssistant | undefined,
  action: NavbarAction | undefined,
  openSheet: (sheetAction: SheetCardAction) => void
): void {
  if (!action || action.action === "none") return;

  switch (action.action) {
    case "navigate": {
      const target = action.navigation_path || action.url;
      if (target) navigateToPath(target);
      break;
    }
    case "url": {
      const url = action.url_path || action.url;
      if (!url) break;
      if (action.new_tab) {
        window.open(url, "_blank", "noopener,noreferrer");
      } else {
        window.location.href = url;
      }
      break;
    }
    case "call-service":
    case "perform-action": {
      if (!hass) break;
      const rawSvc = action.service || action.perform_action;
      if (!rawSvc || !rawSvc.includes(".")) break;
      const [domain, service] = rawSvc.split(".", 2);
      const data = action.service_data || action.data || {};
      void hass.callService(domain, service, data, action.target as { entity_id?: string | string[] } | undefined);
      break;
    }
    case "toggle": {
      const entityId = action.entity || action.entity_id;
      if (!hass || !entityId) break;
      void hass.callService("homeassistant", "toggle", { entity_id: entityId });
      break;
    }
    case "more-info": {
      const entityId = action.entity || action.entity_id;
      if (!entityId) break;
      hostEl.dispatchEvent(
        new CustomEvent("hass-more-info", {
          bubbles: true,
          composed: true,
          detail: { entityId },
        })
      );
      break;
    }
    case "sheet_card": {
      openSheet(action);
      break;
    }
    case "fire-dom-event": {
      hostEl.dispatchEvent(
        new CustomEvent("ll-custom", {
          bubbles: true,
          composed: true,
          detail: action,
        })
      );
      break;
    }
    default:
      break;
  }
}
