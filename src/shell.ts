import { executeNavbarAction, navigateToPath } from "./actions";
import { extractArtworkPalette, paletteToInlineStyle } from "./artwork-palette";
import { aggregateOverflowBadge, evaluateBadgeRules, getEntityNumericCount } from "./badges";
import { HaLitBundle } from "./lit";
import { resolveEffectiveConfig } from "./profiles";
import { buildNavbarStyles } from "./styles";
import {
  AccessoryActionConfig,
  ArtworkPalette,
  EffectiveNavbarConfig,
  EvaluatedBadge,
  HomeAssistant,
  MediaPlayerItemConfig,
  NavbarRouteConfig,
  NormalizedPlayerState,
  PassableNavbarConfig,
  SheetCardAction,
  StandaloneButtonConfig,
} from "./types";

/* eslint-disable @typescript-eslint/no-explicit-any */

declare global {
  interface Window {
    loadCardHelpers?: () => Promise<{
      createCardElement: (config: Record<string, unknown>) => HTMLElement & { hass?: HomeAssistant };
    }>;
  }
}

function normalizePath(p: string): string {
  const clean = (p || "").split("?")[0].split("#")[0].replace(/\/+$/, "");
  return clean || "/";
}

function isRouteActive(route: NavbarRouteConfig, activePath: string): boolean {
  const cur = normalizePath(activePath);
  if (route.url && normalizePath(route.url) === cur) return true;
  if (Array.isArray(route.match_paths)) {
    for (const mp of route.match_paths) {
      if (normalizePath(mp) === cur) return true;
    }
  }
  if (Array.isArray(route.match_prefixes)) {
    for (const pref of route.match_prefixes) {
      const np = normalizePath(pref);
      if (np !== "/" && (cur === np || cur.startsWith(np + "/"))) return true;
    }
  }
  return false;
}

function resolvePlayerState(
  hass: HomeAssistant | undefined,
  cfg: MediaPlayerItemConfig
): NormalizedPlayerState {
  const st = hass?.states?.[cfg.entity_id];
  const attrs = st?.attributes || {};
  const maId = cfg.ma_entity_id || (hass?.states?.[`${cfg.entity_id}_ma`] ? `${cfg.entity_id}_ma` : null);
  const maSt = maId ? hass?.states?.[maId] : undefined;
  const maAttrs = maSt?.attributes || {};

  const state = st?.state || "unavailable";
  const groupMembers = Array.isArray(attrs.group_members) ? (attrs.group_members as string[]) : [];
  const isGroupChild = groupMembers.length > 1 && groupMembers[0] !== cfg.entity_id;

  const title = String(attrs.media_title || maAttrs.media_title || "").trim();
  const artist = String(attrs.media_artist || maAttrs.media_artist || "").trim();
  const name = String(cfg.name || attrs.friendly_name || cfg.entity_id.replace(/^media_player\./, ""));

  const rawPic = String(
    attrs.entity_picture_local ||
      attrs.entity_picture ||
      maAttrs.entity_picture_local ||
      maAttrs.entity_picture ||
      ""
  );
  const artworkUrl = rawPic && hass?.hassUrl && rawPic.startsWith("/") ? hass.hassUrl(rawPic) : rawPic;

  const duration =
    typeof attrs.media_duration === "number" && attrs.media_duration > 0
      ? attrs.media_duration
      : typeof maAttrs.media_duration === "number" && maAttrs.media_duration > 0
        ? maAttrs.media_duration
        : 0;
  const position =
    typeof attrs.media_position === "number"
      ? attrs.media_position
      : typeof maAttrs.media_position === "number"
        ? maAttrs.media_position
        : 0;
  const positionUpdatedAt =
    typeof attrs.media_position_updated_at === "string"
      ? attrs.media_position_updated_at
      : typeof maAttrs.media_position_updated_at === "string"
        ? maAttrs.media_position_updated_at
        : null;

  return {
    config: cfg,
    entityId: cfg.entity_id,
    maEntityId: maId,
    name,
    state,
    isPlaying: state === "playing",
    isPaused: state === "paused",
    isGroupChild,
    title: title || (state === "playing" ? "Playing" : state === "paused" ? "Paused" : name),
    subtitle: artist || name,
    artworkUrl,
    duration,
    position,
    positionUpdatedAt,
  };
}

function getLiveProgressPct(p: NormalizedPlayerState | null): number {
  if (!p || p.duration <= 0) return 0;
  let pos = p.position;
  if (p.isPlaying && p.positionUpdatedAt) {
    const t = new Date(p.positionUpdatedAt).getTime();
    if (Number.isFinite(t)) {
      pos = pos + Math.max(0, (Date.now() - t) / 1000);
    }
  }
  return Math.max(0, Math.min(100, (pos / p.duration) * 100));
}

export function createNavbarShellClass(lit: HaLitBundle): any {
  const { LitElement, html, css } = lit;

  return class PassableNavbarShell extends LitElement {
    static properties = {
      hass: { attribute: false },
      config: { attribute: false },
      activePath: { type: String },
      _viewportWidth: { state: true },
      _activeSheet: { state: true },
      _activeSheetAction: { state: true },
      _manualSpeakerId: { state: true },
      _artworkPalette: { state: true },
      _progressTick: { state: true },
    };

    static styles = buildNavbarStyles(css);

    hass: HomeAssistant | undefined;
    config: PassableNavbarConfig | undefined;
    activePath: string;
    _viewportWidth: number;
    _activeSheet: "media" | "more" | "card" | null;
    _activeSheetAction: SheetCardAction | null;
    _manualSpeakerId: string | null;
    _artworkPalette: ArtworkPalette | null;
    _progressTick: number;

    _mountedCard: (HTMLElement & { hass?: HomeAssistant; setConfig?: (cfg: any) => void }) | null;
    _mountedCardKey: string;
    _lastArtKey: string;
    _progressTimer: number | null;
    _resizeHandler: (() => void) | null;
    _locationHandler: (() => void) | null;
    _keyHandler: ((e: KeyboardEvent) => void) | null;
    _touchStartX: number | null;
    _touchStartY: number | null;
    _holdTimer: number | null;
    _holdFired: boolean;
    _lastMetricsKey: string;

    constructor() {
      super();
      this.hass = undefined;
      this.config = undefined;
      this.activePath = typeof window !== "undefined" ? window.location.pathname : "/";
      this._viewportWidth = typeof window !== "undefined" ? window.innerWidth : 1024;
      this._activeSheet = null;
      this._activeSheetAction = null;
      this._manualSpeakerId = null;
      this._artworkPalette = null;
      this._progressTick = 0;

      this._mountedCard = null;
      this._mountedCardKey = "";
      this._lastArtKey = "";
      this._progressTimer = null;
      this._resizeHandler = null;
      this._locationHandler = null;
      this._keyHandler = null;
      this._touchStartX = null;
      this._touchStartY = null;
      this._holdTimer = null;
      this._holdFired = false;
      this._lastMetricsKey = "";
    }

    connectedCallback(): void {
      super.connectedCallback();
      this._viewportWidth = window.innerWidth;
      this.activePath = window.location.pathname;

      this._resizeHandler = () => {
        if (Math.abs(window.innerWidth - this._viewportWidth) >= 2) {
          this._viewportWidth = window.innerWidth;
          this.requestUpdate();
        }
      };
      this._locationHandler = () => {
        this.activePath = window.location.pathname;
        this.requestUpdate();
      };
      this._keyHandler = (e: KeyboardEvent) => {
        if (e.key === "Escape" && this._activeSheet) {
          this._closeSheet();
        }
      };

      window.addEventListener("resize", this._resizeHandler, { passive: true });
      window.addEventListener("location-changed", this._locationHandler);
      window.addEventListener("popstate", this._locationHandler);
      window.addEventListener("keydown", this._keyHandler);

      this._progressTimer = window.setInterval(() => {
        if (this._getEffectivePlayersInfo().active?.isPlaying) {
          this._progressTick += 1;
        }
      }, 2000);
    }

    disconnectedCallback(): void {
      super.disconnectedCallback();
      if (this._resizeHandler) window.removeEventListener("resize", this._resizeHandler);
      if (this._locationHandler) {
        window.removeEventListener("location-changed", this._locationHandler);
        window.removeEventListener("popstate", this._locationHandler);
      }
      if (this._keyHandler) window.removeEventListener("keydown", this._keyHandler);
      if (this._progressTimer !== null) {
        clearInterval(this._progressTimer);
        this._progressTimer = null;
      }
      if (this._holdTimer !== null) {
        clearTimeout(this._holdTimer);
        this._holdTimer = null;
      }
    }

    _getEffective(): EffectiveNavbarConfig | null {
      if (!this.config) return null;
      return resolveEffectiveConfig(this.config, this.hass, this._viewportWidth);
    }

    _getEffectivePlayersInfo(): {
      players: NormalizedPlayerState[];
      active: NormalizedPlayerState | null;
      playingCount: number;
      hasAnyActive: boolean;
    } {
      const eff = this._getEffective();
      if (!eff || !eff.mediaPlayer.enabled || eff.mediaPlayer.players.length === 0) {
        return { players: [], active: null, playingCount: 0, hasAnyActive: false };
      }

      const players = eff.mediaPlayer.players.map((p) => resolvePlayerState(this.hass, p));
      const activeWhen = eff.mediaPlayer.active_when;
      const isAct = (p: NormalizedPlayerState) =>
        activeWhen === "playing_or_paused" ? p.isPlaying || p.isPaused : p.isPlaying;

      const activePlaying = players.filter((p) => p.isPlaying && !p.isGroupChild);
      const playingCount = activePlaying.length || players.filter((p) => p.isPlaying).length;
      const anyActive = players.some(isAct);

      let active: NormalizedPlayerState | null = null;
      if (this._manualSpeakerId) {
        const manual = players.find((p) => p.entityId === this._manualSpeakerId);
        if (manual && (isAct(manual) || !anyActive)) {
          active = manual;
        }
      }
      if (!active) active = players.find((p) => isAct(p) && !p.isGroupChild) || null;
      if (!active) active = players.find(isAct) || null;
      if (!active && eff.mediaPlayer.default_entity) {
        active = players.find((p) => p.entityId === eff.mediaPlayer.default_entity) || null;
      }
      if (!active) active = players[0] || null;

      return { players, active, playingCount, hasAnyActive: anyActive };
    }

    _syncArtworkPalette(): void {
      const eff = this._getEffective();
      const info = this._getEffectivePlayersInfo();
      const useArt = eff?.mediaPlayer.use_art_colors !== false;
      const dark = this.hass?.themes?.darkMode !== false;
      const url = useArt && info.hasAnyActive && info.active?.artworkUrl ? info.active.artworkUrl : "";
      const key = `${dark ? "d" : "l"}:${url}`;

      if (key === this._lastArtKey) return;
      this._lastArtKey = key;

      if (!url) {
        this._artworkPalette = null;
        return;
      }

      extractArtworkPalette(url, dark, (palette) => {
        if (this._lastArtKey === key) {
          this._artworkPalette = palette;
        }
      });
    }

    _emitMetrics(): void {
      const eff = this._getEffective();
      if (!eff) return;

      const rootEl = this.shadowRoot?.querySelector(".pn-root") as HTMLElement | null;
      let bottomPx = 0;
      let topPx = 0;
      let railPx = 0;

      if (eff.autoPadding.enabled && rootEl) {
        const rect = rootEl.getBoundingClientRect();
        if (eff.position === "bottom") {
          bottomPx = eff.autoPadding.bottom_px ?? Math.max(88, Math.ceil(rect.height + 10));
        } else if (eff.position === "top") {
          topPx = eff.autoPadding.top_px ?? Math.max(76, Math.ceil(rect.height + 10));
        } else {
          railPx = eff.autoPadding.rail_px ?? Math.max(84, Math.ceil(rect.width + 12));
        }
      }

      const key = `${eff.position}|${eff.style}|${bottomPx}|${topPx}|${railPx}`;
      if (key === this._lastMetricsKey) return;
      this._lastMetricsKey = key;

      this.dispatchEvent(
        new CustomEvent("passable-navbar-metrics", {
          bubbles: true,
          composed: true,
          detail: { position: eff.position, style: eff.style, bottomPx, topPx, railPx },
        })
      );
    }

    updated(): void {
      this._syncArtworkPalette();
      this._syncSheetCard();
      this._emitMetrics();
    }

    _openSheet(mode: "media" | "more" | "card", action?: SheetCardAction): void {
      this._activeSheet = mode;
      this._activeSheetAction = action || null;
      this._mountedCardKey = "";
    }

    _closeSheet(): void {
      this._activeSheet = null;
      this._activeSheetAction = null;
      this._mountedCard = null;
      this._mountedCardKey = "";
    }

    _buildMediaCardConfig(eff: EffectiveNavbarConfig): Record<string, unknown> {
      const info = this._getEffectivePlayersInfo();
      const targetEntity = info.active?.entityId || eff.mediaPlayer.default_entity || eff.mediaPlayer.players[0]?.entity_id;
      return {
        type: "custom:passable-media-player-card",
        layout: "hub",
        mode: "in-card",
        height: "100%",
        entity_id: targetEntity,
        use_art_colors: eff.mediaPlayer.use_art_colors,
        media_players: eff.mediaPlayer.players,
        options: {
          player_is_active_when: eff.mediaPlayer.active_when,
          show_volume_step_buttons: true,
          transparent_background_on_home: false,
          ...(eff.mediaPlayer.card_options || {}),
        },
      };
    }

    async _syncSheetCard(): Promise<void> {
      const container = this.shadowRoot?.querySelector(".sheet-card-mount") as HTMLElement | null;
      if (!container || !this._activeSheet || this._activeSheet === "more") {
        return;
      }

      const eff = this._getEffective();
      if (!eff) return;

      let cardCfg: Record<string, unknown> | null = null;
      let key = "";

      if (this._activeSheet === "media") {
        cardCfg = this._buildMediaCardConfig(eff);
        key = `media:${String(cardCfg.entity_id || "")}`;
      } else if (this._activeSheet === "card" && this._activeSheetAction?.card) {
        cardCfg = this._activeSheetAction.card;
        key = `card:${JSON.stringify(cardCfg)}`;
      }

      if (!cardCfg) return;

      if (this._mountedCard && this._mountedCardKey === key) {
        if (this.hass) this._mountedCard.hass = this.hass;
        if (!container.contains(this._mountedCard)) {
          container.innerHTML = "";
          container.appendChild(this._mountedCard);
        }
        return;
      }

      this._mountedCardKey = key;
      let el: (HTMLElement & { hass?: HomeAssistant; setConfig?: (cfg: any) => void }) | null = null;

      try {
        if (window.loadCardHelpers) {
          const helpers = await window.loadCardHelpers();
          el = helpers.createCardElement(cardCfg);
        }
      } catch {
        el = null;
      }

      if (!el) {
        const rawType = String(cardCfg.type || "");
        const tag = rawType.startsWith("custom:") ? rawType.slice(7) : rawType;
        if (tag) {
          const fallbackEl = document.createElement(tag) as HTMLElement & {
            hass?: HomeAssistant;
            setConfig?: (cfg: any) => void;
          };
          if (typeof fallbackEl.setConfig === "function") {
            fallbackEl.setConfig(cardCfg);
          }
          el = fallbackEl;
        }
      }

      if (!el || this._mountedCardKey !== key) return;

      if (this._activeSheet === "media" || this._activeSheetAction?.fill_height) {
        el.style.display = "block";
        el.style.width = "100%";
        el.style.height = "100%";
      }
      if (this.hass) el.hass = this.hass;

      this._mountedCard = el;
      const liveContainer = this.shadowRoot?.querySelector(".sheet-card-mount") as HTMLElement | null;
      if (liveContainer) {
        liveContainer.innerHTML = "";
        liveContainer.appendChild(el);
      }
    }

    _handleSheetCustomEvent(e: Event): void {
      const ce = e as CustomEvent;
      if (e.type === "ll-custom") {
        const svc = ce.detail?.browser_mod?.service;
        if (svc === "browser_mod.close_popup") {
          e.stopPropagation();
          this._closeSheet();
        }
        return;
      }
      if (e.type === "close-dialog" || e.type === "passable-sheet-close" || e.type === "browser_mod.close_popup") {
        e.stopPropagation();
        this._closeSheet();
      }
    }

    _cycleSpeaker(dir: number, e?: Event): void {
      e?.stopPropagation();
      const info = this._getEffectivePlayersInfo();
      if (info.players.length <= 1) return;
      const activeList = info.hasAnyActive
        ? info.players.filter((p) => p.isPlaying || p.isPaused)
        : info.players;
      const pool = activeList.length > 1 ? activeList : info.players;
      const curIdx = pool.findIndex((p) => p.entityId === info.active?.entityId);
      const nextIdx = ((curIdx >= 0 ? curIdx : 0) + dir + pool.length) % pool.length;
      this._manualSpeakerId = pool[nextIdx].entityId;
    }

    _togglePlayPause(e: Event): void {
      e.stopPropagation();
      if (!this.hass) return;
      const info = this._getEffectivePlayersInfo();
      const target = info.active;
      if (!target) return;
      void this.hass.callService("media_player", "media_play_pause", { entity_id: target.entityId });
    }

    _startHold(action: any): void {
      this._holdFired = false;
      if (!action) return;
      if (this._holdTimer !== null) clearTimeout(this._holdTimer);
      this._holdTimer = window.setTimeout(() => {
        this._holdFired = true;
        executeNavbarAction(this as unknown as HTMLElement, this.hass, action, (sa) => this._openSheet("card", sa));
      }, 480);
    }

    _cancelHold(): void {
      if (this._holdTimer !== null) {
        clearTimeout(this._holdTimer);
        this._holdTimer = null;
      }
    }

    _onRouteClick(route: NavbarRouteConfig): void {
      if (this._holdFired) {
        this._holdFired = false;
        return;
      }
      if (route.tap_action) {
        executeNavbarAction(this as unknown as HTMLElement, this.hass, route.tap_action, (sa) => this._openSheet("card", sa));
      } else if (route.url) {
        navigateToPath(route.url);
      }
      if (this._activeSheet === "more") {
        this._closeSheet();
      }
    }

    _renderBadge(badge: EvaluatedBadge): unknown {
      if (!badge.show) return "";
      const style = badge.color ? `background:${badge.color};` : "";
      const cls = [
        "badge-dot",
        `sev-${badge.severity}`,
        badge.text ? "has-text" : "",
        badge.pulse ? "pulse" : "",
      ]
        .filter(Boolean)
        .join(" ");
      return html`<span class="${cls}" style="${style}">${badge.text || ""}</span>`;
    }

    _renderStandaloneButton(btn: StandaloneButtonConfig): unknown {
      const badge = evaluateBadgeRules(this.hass, btn.badge_rules, btn.count_entity);
      const count = getEntityNumericCount(this.hass, btn.count_entity);
      if (btn.hide_when_zero && count === 0 && !badge.show) return "";
      const variant = btn.variant || "tonal";
      const cls = ["standalone-btn", `variant-${variant}`, btn.label ? "" : "icon-only"]
        .filter(Boolean)
        .join(" ");
      return html`
        <button
          class="${cls}"
          title="${btn.tooltip || btn.label || ""}"
          aria-label="${btn.label || btn.tooltip || "Action"}"
          @pointerdown=${() => this._startHold(btn.hold_action)}
          @pointerup=${() => this._cancelHold()}
          @pointerleave=${() => this._cancelHold()}
          @click=${() => {
            if (this._holdFired) {
              this._holdFired = false;
              return;
            }
            executeNavbarAction(this as unknown as HTMLElement, this.hass, btn.tap_action, (sa) => this._openSheet("card", sa));
          }}
        >
          <ha-ripple></ha-ripple>
          <ha-icon icon="${btn.icon}"></ha-icon>
          ${btn.label ? html`<span>${btn.label}</span>` : ""}
          ${this._renderBadge(badge)}
        </button>
      `;
    }

    _renderStandaloneSlots(buttons: StandaloneButtonConfig[]): unknown {
      if (!buttons.length) return "";
      const groups = new Map<string, StandaloneButtonConfig[]>();
      const items: Array<{ type: "single"; btn: StandaloneButtonConfig } | { type: "group"; btns: StandaloneButtonConfig[] }> = [];

      for (const b of buttons) {
        if (b.group) {
          if (!groups.has(b.group)) {
            const arr: StandaloneButtonConfig[] = [];
            groups.set(b.group, arr);
            items.push({ type: "group", btns: arr });
          }
          groups.get(b.group)!.push(b);
        } else {
          items.push({ type: "single", btn: b });
        }
      }

      return items.map((it) =>
        it.type === "single"
          ? this._renderStandaloneButton(it.btn)
          : html`<div class="standalone-group">${it.btns.map((b) => this._renderStandaloneButton(b))}</div>`
      );
    }

    _renderNavItem(route: NavbarRouteConfig, showLabels: boolean): unknown {
      const active = isRouteActive(route, this.activePath);
      const badge = evaluateBadgeRules(this.hass, route.badge_rules);
      const icon = active && route.active_icon ? route.active_icon : route.icon;

      return html`
        <button
          class="nav-item ${active ? "active" : ""} ${showLabels ? "" : "no-label"}"
          aria-label="${route.label}"
          aria-current="${active ? "page" : "false"}"
          @pointerdown=${() => this._startHold(route.hold_action)}
          @pointerup=${() => this._cancelHold()}
          @pointerleave=${() => this._cancelHold()}
          @click=${() => this._onRouteClick(route)}
        >
          <ha-ripple></ha-ripple>
          <span class="nav-pill-indicator">
            <ha-icon icon="${icon}"></ha-icon>
            ${this._renderBadge(badge)}
          </span>
          ${showLabels ? html`<span class="nav-label">${route.label}</span>` : ""}
        </button>
      `;
    }

    _renderAccessoryRow(eff: EffectiveNavbarConfig): unknown {
      const info = this._getEffectivePlayersInfo();
      const showMediaPill =
        eff.mediaPlayer.enabled &&
        (info.hasAnyActive || eff.mediaPlayer.idle_mode !== "hide");

      const visibleAccessories = eff.accessoryActions.filter((a) => {
        if (!a.hide_when_zero) return true;
        const badge = evaluateBadgeRules(this.hass, a.badge_rules, a.count_entity);
        return badge.show || getEntityNumericCount(this.hass, a.count_entity) > 0;
      });

      if (!showMediaPill && visibleAccessories.length === 0) return "";

      const palStyle =
        eff.mediaPlayer.use_art_colors && info.hasAnyActive
          ? paletteToInlineStyle(this._artworkPalette)
          : "";
      const isQuickLaunch = !info.hasAnyActive && eff.mediaPlayer.idle_mode === "quick_launch";
      const progressPct = getLiveProgressPct(info.active);

      return html`
        <div class="accessory-row">
          ${showMediaPill
            ? isQuickLaunch
              ? html`
                  <div
                    class="media-pill quick-launch"
                    role="button"
                    tabindex="0"
                    aria-label="Open Media Player"
                    @click=${() => this._openSheet("media")}
                  >
                    <span class="media-thumb">
                      <ha-icon icon="${eff.mediaPlayer.quick_launch_icon}"></ha-icon>
                    </span>
                    <div class="media-meta">
                      <span class="media-title">${eff.mediaPlayer.quick_launch_label}</span>
                    </div>
                  </div>
                `
              : html`
                  <div
                    class="media-pill ${this._artworkPalette ? "has-art-palette" : ""}"
                    style="${palStyle}"
                    role="button"
                    tabindex="0"
                    aria-label="Open Media Player"
                    @touchstart=${(e: TouchEvent) => {
                      this._touchStartX = e.touches[0]?.clientX ?? null;
                    }}
                    @touchend=${(e: TouchEvent) => {
                      if (this._touchStartX === null) return;
                      const endX = e.changedTouches[0]?.clientX ?? this._touchStartX;
                      const dx = endX - this._touchStartX;
                      this._touchStartX = null;
                      if (Math.abs(dx) > 42) {
                        this._cycleSpeaker(dx < 0 ? 1 : -1);
                      }
                    }}
                    @click=${() => this._openSheet("media")}
                  >
                    <span class="media-thumb">
                      ${info.active?.artworkUrl
                        ? html`<img src="${info.active.artworkUrl}" alt="" />`
                        : html`<ha-icon icon="mdi:speaker"></ha-icon>`}
                    </span>
                    <div class="media-meta">
                      <span class="media-title">${info.active?.title || "Media"}</span>
                      <span class="media-sub">
                        <span>${info.active?.name || ""}</span>
                        ${info.playingCount > 1
                          ? html`<span class="zone-chip">${info.playingCount} playing</span>`
                          : ""}
                      </span>
                    </div>
                    ${info.players.length > 1
                      ? html`
                          <button
                            class="media-ctrl-btn"
                            title="Switch active speaker"
                            aria-label="Switch active speaker"
                            @click=${(e: Event) => this._cycleSpeaker(1, e)}
                          >
                            <ha-icon icon="mdi:chevron-right"></ha-icon>
                          </button>
                        `
                      : ""}
                    <button
                      class="media-ctrl-btn primary"
                      title="${info.active?.isPlaying ? "Pause" : "Play"}"
                      aria-label="${info.active?.isPlaying ? "Pause" : "Play"}"
                      @click=${(e: Event) => this._togglePlayPause(e)}
                    >
                      <ha-icon icon="${info.active?.isPlaying ? "mdi:pause" : "mdi:play"}"></ha-icon>
                    </button>
                    ${info.active && info.active.duration > 0
                      ? html`
                          <div class="media-progress-bar">
                            <div class="media-progress-fill" style="width:${progressPct.toFixed(1)}%;"></div>
                          </div>
                        `
                      : ""}
                  </div>
                `
            : ""}
          ${visibleAccessories.map((acc: AccessoryActionConfig) => {
            const badge = evaluateBadgeRules(this.hass, acc.badge_rules, acc.count_entity);
            const icon = badge.show && acc.active_icon ? acc.active_icon : acc.icon;
            return html`
              <button
                class="accessory-btn"
                title="${acc.label || ""}"
                aria-label="${acc.label || "Action"}"
                @pointerdown=${() => this._startHold(acc.hold_action)}
                @pointerup=${() => this._cancelHold()}
                @pointerleave=${() => this._cancelHold()}
                @click=${() => {
                  if (this._holdFired) {
                    this._holdFired = false;
                    return;
                  }
                  executeNavbarAction(this as unknown as HTMLElement, this.hass, acc.tap_action, (sa) => this._openSheet("card", sa));
                }}
              >
                <ha-ripple></ha-ripple>
                <ha-icon icon="${icon}"></ha-icon>
                ${this._renderBadge(badge)}
              </button>
            `;
          })}
        </div>
      `;
    }

    _renderSheet(eff: EffectiveNavbarConfig): unknown {
      if (!this._activeSheet) return "";

      if (this._activeSheet === "more") {
        const overflow = eff.routes.slice(eff.mobileMaxRoutes);
        return html`
          <div
            class="popup-backdrop"
            @click=${(e: Event) => {
              if (e.target === e.currentTarget) this._closeSheet();
            }}
          >
            <div class="popup-sheet" role="dialog" aria-modal="true" aria-label="More Navigation">
              <div class="sheet-drag-handle"></div>
              <div class="popup-header">
                <button class="close-button" aria-label="Close" @click=${() => this._closeSheet()}>
                  <ha-icon icon="mdi:close"></ha-icon>
                </button>
                <div class="popup-title-stack">
                  <h3>${eff.moreLabel}</h3>
                  <div class="popup-subtitle">Additional destinations</div>
                </div>
              </div>
              <div class="popup-body">
                <div class="more-grid">
                  ${overflow.map((r) => {
                    const active = isRouteActive(r, this.activePath);
                    const badge = evaluateBadgeRules(this.hass, r.badge_rules);
                    return html`
                      <button
                        class="more-tile ${active ? "active" : ""}"
                        @click=${() => this._onRouteClick(r)}
                      >
                        <ha-icon icon="${active && r.active_icon ? r.active_icon : r.icon}"></ha-icon>
                        <span class="more-tile-label">${r.label}</span>
                        ${this._renderBadge(badge)}
                      </button>
                    `;
                  })}
                </div>
              </div>
            </div>
          </div>
        `;
      }

      const isMedia = this._activeSheet === "media";
      const fillHeight = isMedia || !!this._activeSheetAction?.fill_height;
      const info = isMedia ? this._getEffectivePlayersInfo() : null;
      const palStyle =
        isMedia && eff.mediaPlayer.use_art_colors && info?.hasAnyActive
          ? paletteToInlineStyle(this._artworkPalette)
          : "";
      const title = isMedia
        ? info?.active?.name || "Media Player"
        : this._activeSheetAction?.title || "Panel";
      const subtitle = isMedia
        ? info?.playingCount
          ? `${info.playingCount} active zone${info.playingCount === 1 ? "" : "s"}`
          : "Music Assistant & Speakers"
        : this._activeSheetAction?.subtitle || "";
      const customMaxH = !fillHeight && this._activeSheetAction?.max_height
        ? `max-height:${this._activeSheetAction.max_height};`
        : "";

      return html`
        <div
          class="popup-backdrop"
          @click=${(e: Event) => {
            if (e.target === e.currentTarget) this._closeSheet();
          }}
        >
          <div
            class="popup-sheet ${fillHeight ? "fill-height" : ""}"
            style="${palStyle}${palStyle ? ";" : ""}${customMaxH}"
            role="dialog"
            aria-modal="true"
            aria-label="${title}"
            @ll-custom=${(e: Event) => this._handleSheetCustomEvent(e)}
            @close-dialog=${(e: Event) => this._handleSheetCustomEvent(e)}
            @passable-sheet-close=${(e: Event) => this._handleSheetCustomEvent(e)}
            @browser_mod.close_popup=${(e: Event) => this._handleSheetCustomEvent(e)}
          >
            <div
              class="sheet-drag-handle"
              @touchstart=${(e: TouchEvent) => {
                this._touchStartY = e.touches[0]?.clientY ?? null;
              }}
              @touchend=${(e: TouchEvent) => {
                if (this._touchStartY === null) return;
                const endY = e.changedTouches[0]?.clientY ?? this._touchStartY;
                const dy = endY - this._touchStartY;
                this._touchStartY = null;
                if (dy > 55) this._closeSheet();
              }}
            ></div>
            <div class="popup-header">
              <button class="close-button" aria-label="Close" @click=${() => this._closeSheet()}>
                <ha-icon icon="mdi:close"></ha-icon>
              </button>
              <div class="popup-title-stack">
                <h3>${title}</h3>
                ${subtitle ? html`<div class="popup-subtitle">${subtitle}</div>` : ""}
              </div>
              ${isMedia && info && info.players.length > 1
                ? html`
                    <button
                      class="popup-header-action"
                      @click=${(e: Event) => this._cycleSpeaker(1, e)}
                    >
                      Switch
                    </button>
                  `
                : ""}
            </div>
            <div class="popup-body ${fillHeight ? "fill-height" : ""}">
              <div class="sheet-card-mount"></div>
            </div>
          </div>
        </div>
      `;
    }

    render(): unknown {
      const eff = this._getEffective();
      if (!eff || !eff.enabled) return html``;

      const useOverflow =
        eff.isMobile &&
        eff.mobileMaxRoutes > 0 &&
        eff.routes.length > eff.mobileMaxRoutes;
      const primaryRoutes = useOverflow ? eff.routes.slice(0, eff.mobileMaxRoutes) : eff.routes;
      const overflowRoutes = useOverflow ? eff.routes.slice(eff.mobileMaxRoutes) : [];
      const overflowActive = overflowRoutes.some((r) => isRouteActive(r, this.activePath));
      const overflowBadge = useOverflow ? aggregateOverflowBadge(this.hass, overflowRoutes) : { show: false, severity: "primary" as const };

      // Split primary routes into visual segments wherever segment_break === true
      const segments: NavbarRouteConfig[][] = [];
      let currentSeg: NavbarRouteConfig[] = [];
      for (const r of primaryRoutes) {
        if (r.segment_break && currentSeg.length > 0) {
          segments.push(currentSeg);
          currentSeg = [];
        }
        currentSeg.push(r);
      }
      if (currentSeg.length > 0) segments.push(currentSeg);

      const leadingStandalone = eff.standaloneButtons.filter((b) => b.placement === "leading");
      const trailingStandalone = eff.standaloneButtons.filter((b) => b.placement !== "leading");

      const rootCls = [
        "pn-root",
        `pos-${eff.position}`,
        `style-${eff.style}`,
        eff.glass ? "glass" : "",
      ]
        .filter(Boolean)
        .join(" ");

      const showAccessoryRow = eff.position === "bottom" || eff.position === "top";

      return html`
        <div class="${rootCls}">
          ${showAccessoryRow ? this._renderAccessoryRow(eff) : ""}
          <nav class="dock-cluster" aria-label="Dashboard Navigation">
            ${this._renderStandaloneSlots(leadingStandalone)}
            ${segments.map(
              (seg, sIdx) => html`
                ${eff.style === "docked" && sIdx > 0 ? html`<span class="segment-divider"></span>` : ""}
                <div class="nav-segment">
                  ${seg.map((r) => this._renderNavItem(r, eff.showLabels))}
                  ${useOverflow && sIdx === segments.length - 1
                    ? html`
                        <button
                          class="nav-item ${overflowActive ? "active" : ""} ${eff.showLabels ? "" : "no-label"}"
                          aria-label="${eff.moreLabel}"
                          @click=${() => this._openSheet("more")}
                        >
                          <ha-ripple></ha-ripple>
                          <span class="nav-pill-indicator">
                            <ha-icon icon="${eff.moreIcon}"></ha-icon>
                            ${this._renderBadge(overflowBadge)}
                          </span>
                          ${eff.showLabels ? html`<span class="nav-label">${eff.moreLabel}</span>` : ""}
                        </button>
                      `
                    : ""}
                </div>
              `
            )}
            ${this._renderStandaloneSlots(trailingStandalone)}
          </nav>
        </div>
        ${this._renderSheet(eff)}
      `;
    }
  };
}
