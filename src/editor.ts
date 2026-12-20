import { HaLitBundle } from "./lit";
import { HomeAssistant, PassableNavbarConfig } from "./types";

/* eslint-disable @typescript-eslint/no-explicit-any */

export function createNavbarEditorClass(lit: HaLitBundle): any {
  const { LitElement, html, css } = lit;

  return class PassableNavbarCardEditor extends LitElement {
    static properties = {
      hass: { attribute: false },
      _config: { state: true },
    };

    static styles = css`
      :host {
        display: block;
      }
      .editor-wrap {
        display: flex;
        flex-direction: column;
        gap: 14px;
        padding: 4px 0;
      }
      .editor-note {
        font-size: 12px;
        line-height: 1.45;
        padding: 10px 12px;
        border-radius: 12px;
        background: var(--md-sys-color-surface-container-high, rgba(128, 128, 128, 0.1));
        color: var(--md-sys-color-on-surface-variant, var(--secondary-text-color));
      }
    `;

    hass: HomeAssistant | undefined;
    _config: PassableNavbarConfig | undefined;

    constructor() {
      super();
      this.hass = undefined;
      this._config = undefined;
    }

    setConfig(config: PassableNavbarConfig): void {
      this._config = { ...config };
    }

    _valueChanged(ev: CustomEvent): void {
      if (!this._config) return;
      const next = { ...this._config, ...ev.detail.value };
      this._config = next;
      this.dispatchEvent(
        new CustomEvent("config-changed", {
          bubbles: true,
          composed: true,
          detail: { config: next },
        })
      );
    }

    render(): unknown {
      if (!this.hass || !this._config) return html``;

      const schema = [
        {
          name: "style",
          label: "Navbar Style",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "floating", label: "Floating Pill" },
                { value: "docked", label: "Docked Edge-to-Edge" },
              ],
            },
          },
        },
        {
          name: "position",
          label: "Position",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "bottom", label: "Bottom" },
                { value: "left", label: "Left Rail" },
                { value: "right", label: "Right Rail" },
                { value: "top", label: "Top" },
              ],
            },
          },
        },
        {
          name: "glass",
          label: "Glass Backdrop Blur",
          selector: { boolean: {} },
        },
        {
          name: "show_labels",
          label: "Show Route Labels",
          selector: { boolean: {} },
        },
        {
          name: "mobile_max_routes",
          label: "Max Mobile Routes before 'More' (0 = show all)",
          selector: { number: { min: 0, max: 8, mode: "box" } },
        },
      ];

      return html`
        <div class="editor-wrap">
          <div class="editor-note">
            <strong>Tip:</strong> For flicker-free navigation across all views, move this configuration to a top-level
            <code>passable_navbar:</code> block in your dashboard's Raw Configuration Editor. Use YAML to configure
            <code>routes</code>, <code>standalone_buttons</code>, <code>badge_rules</code>, <code>media_player</code>,
            <code>accessory_actions</code>, and <code>profiles</code>.
          </div>
          <ha-form
            .hass=${this.hass}
            .data=${this._config}
            .schema=${schema}
            .computeLabel=${(s: { label?: string; name: string }) => s.label || s.name}
            @value-changed=${this._valueChanged}
          ></ha-form>
        </div>
      `;
    }
  };
}
