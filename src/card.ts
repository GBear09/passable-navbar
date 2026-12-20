import { HaLitBundle } from "./lit";
import { HomeAssistant, PassableNavbarConfig } from "./types";

/* eslint-disable @typescript-eslint/no-explicit-any */

export function createNavbarCardClass(lit: HaLitBundle): any {
  const { LitElement, html, css } = lit;

  return class PassableNavbarCard extends LitElement {
    static properties = {
      hass: { attribute: false },
      config: { attribute: false },
    };

    static styles = css`
      :host {
        display: block;
      }
      ha-card.pn-card-stub {
        background: var(--md-sys-color-surface-container, var(--card-background-color));
        color: var(--md-sys-color-on-surface, var(--primary-text-color));
        border-radius: var(--ha-card-border-radius, 24px);
        border: 1px solid var(--md-sys-color-outline-variant, var(--divider-color, rgba(128, 128, 128, 0.22)));
        padding: 12px 16px;
        display: flex;
        align-items: center;
        gap: 12px;
        transition: background var(--md-sys-motion-expressive-effects-default, 200ms ease);
      }
      ha-card.pn-card-empty {
        background: transparent;
        border: none;
        box-shadow: none;
        padding: 0;
        margin: 0;
        min-height: 0;
        height: 0;
        overflow: visible;
      }
      .stub-icon {
        width: 38px;
        height: 38px;
        border-radius: 9999px;
        background: var(--md-sys-color-primary-container, color-mix(in srgb, var(--primary-color, #0284c7) 18%, transparent));
        color: var(--md-sys-color-on-primary-container, var(--primary-color, #0284c7));
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .stub-text {
        min-width: 0;
        flex: 1;
      }
      .stub-title {
        font-size: 14px;
        font-weight: 600;
      }
      .stub-sub {
        font-size: 12px;
        color: var(--md-sys-color-on-surface-variant, var(--secondary-text-color));
      }
      @media (prefers-reduced-motion: reduce) {
        * {
          transition-duration: 0.01ms !important;
        }
      }
    `;

    hass: HomeAssistant | undefined;
    config: PassableNavbarConfig | undefined;

    constructor() {
      super();
      this.hass = undefined;
      this.config = undefined;
    }

    static getConfigElement(): HTMLElement {
      return document.createElement("passable-navbar-card-editor");
    }

    static getStubConfig(): PassableNavbarConfig {
      return {
        type: "custom:passable-navbar-card",
        style: "floating",
        position: "bottom",
        glass: true,
        mobile_max_routes: 5,
        routes: [
          { label: "Home", icon: "mdi:home", url: "/lovelace/0" },
          { label: "Areas", icon: "mdi:view-dashboard", url: "/lovelace/areas" },
          { label: "Settings", icon: "mdi:cog", url: "/config/dashboard" },
        ],
      };
    }

    setConfig(config: PassableNavbarConfig): void {
      if (!config || !Array.isArray(config.routes)) {
        throw new Error("passable-navbar-card requires a 'routes' array.");
      }
      this.config = { ...config };
    }

    getGridOptions(): Record<string, unknown> {
      return {
        columns: 12,
        rows: "auto",
        min_columns: 4,
      };
    }

    getCardSize(): number {
      return 1;
    }

    _isGlobalActive(): boolean {
      try {
        const ha = document.querySelector("home-assistant");
        const main = ha?.shadowRoot?.querySelector("home-assistant-main");
        const resolver = main?.shadowRoot?.querySelector("partial-panel-resolver");
        const lovelace = resolver?.querySelector("ha-panel-lovelace");
        const root = lovelace?.shadowRoot?.querySelector("hui-root") as (HTMLElement & { __passableNavbarGlobalActive?: boolean }) | null;
        return !!root?.__passableNavbarGlobalActive;
      } catch {
        return false;
      }
    }

    _isEditMode(): boolean {
      try {
        const ha = document.querySelector("home-assistant");
        const main = ha?.shadowRoot?.querySelector("home-assistant-main");
        const resolver = main?.shadowRoot?.querySelector("partial-panel-resolver");
        const lovelace = resolver?.querySelector("ha-panel-lovelace");
        const root = lovelace?.shadowRoot?.querySelector("hui-root") as (HTMLElement & { lovelace?: { editMode?: boolean } }) | null;
        return !!root?.lovelace?.editMode;
      } catch {
        return false;
      }
    }

    render(): unknown {
      if (!this.config) return html``;

      const globalActive = this._isGlobalActive();
      const editMode = this._isEditMode();

      if (globalActive) {
        return editMode
          ? html`
              <ha-card class="pn-card-stub">
                <span class="stub-icon"><ha-icon icon="mdi:dock-bottom"></ha-icon></span>
                <div class="stub-text">
                  <div class="stub-title">Passable Navbar (Global Mode Active)</div>
                  <div class="stub-sub">Managed by top-level <code>passable_navbar:</code> config — this card is suppressed.</div>
                </div>
              </ha-card>
            `
          : html`<ha-card class="pn-card-empty"></ha-card>`;
      }

      return html`
        <ha-card class="${editMode ? "pn-card-stub" : "pn-card-empty"}">
          ${editMode
            ? html`
                <span class="stub-icon"><ha-icon icon="mdi:dock-bottom"></ha-icon></span>
                <div class="stub-text">
                  <div class="stub-title">Passable Navbar</div>
                  <div class="stub-sub">
                    ${this.config.style || "floating"} · ${this.config.position || "bottom"} · ${this.config.routes.length} routes
                  </div>
                </div>
              `
            : ""}
          <passable-navbar-shell
            .hass=${this.hass}
            .config=${this.config}
          ></passable-navbar-shell>
        </ha-card>
      `;
    }
  };
}
