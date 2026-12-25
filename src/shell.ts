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

  const rawFeat = typeof attrs.supported_features === "number" ? attrs.supported_features : null;
  const maFeat = typeof maAttrs.supported_features === "number" ? maAttrs.supported_features : null;
  const supportsNext =
    (rawFeat !== null && (rawFeat & 32) !== 0) ||
    (maFeat !== null && (maFeat & 32) !== 0) ||
    (rawFeat === null && maFeat === null);
  const canNext =
    supportsNext &&
    (state === "playing" || state === "paused" || maSt?.state === "playing" || maSt?.state === "paused");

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
    canNext,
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
      _moreOpen: { state: true },
      _zonePickerOpen: { state: true },
      _manualSpeakerId: { state: true },
      _sheetMediaEntityId: { state: true },
      _stickyPausedSpeakerId: { state: true },
      _artworkPalette: { state: true },
      _progressTick: { state: true },
    };

    static styles = buildNavbarStyles(css);

    hass: HomeAssistant | undefined;
    config: PassableNavbarConfig | undefined;
    activePath: string;
    _viewportWidth: number;
    _activeSheet: "media" | "card" | null;
    _activeSheetAction: SheetCardAction | null;
    _moreOpen: boolean;
    _zonePickerOpen: boolean;
    _manualSpeakerId: string | null;
    _sheetMediaEntityId: string | null;
    _stickyPausedSpeakerId: string | null;
    _artworkPalette: ArtworkPalette | null;
    _progressTick: number;

    _mountedCard: (HTMLElement & {
      hass?: HomeAssistant;
      setConfig?: (cfg: any) => void;
      setActiveRoom?: (entityId: string) => void;
    }) | null;
    _mountedCardKey: string;
    _lastArtKey: string;
    _progressTimer: number | null;
    _resizeHandler: (() => void) | null;
    _locationHandler: (() => void) | null;
    _keyHandler: ((e: KeyboardEvent) => void) | null;
    _dockObserver: ResizeObserver | null;
    _observedRootEl: Element | null;
    _touchStartX: number | null;
    _touchStartY: number | null;
    _mediaSwiped: boolean;
    _dragStartY: number | null;
    _dragStartX: number | null;
    _dragStartTime: number;
    _dragCurrentY: number;
    _dragFromHandle: boolean;
    _isDraggingSheet: boolean;
    _dragTouchMoveBound: ((e: TouchEvent) => void) | null;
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
      this._moreOpen = false;
      this._zonePickerOpen = false;
      this._manualSpeakerId = null;
      this._sheetMediaEntityId = null;
      this._stickyPausedSpeakerId = null;
      this._artworkPalette = null;
      this._progressTick = 0;

      this._mountedCard = null;
      this._mountedCardKey = "";
      this._lastArtKey = "";
      this._progressTimer = null;
      this._resizeHandler = null;
      this._locationHandler = null;
      this._keyHandler = null;
      this._dockObserver = null;
      this._observedRootEl = null;
      this._touchStartX = null;
      this._touchStartY = null;
      this._mediaSwiped = false;
      this._dragStartY = null;
      this._dragStartX = null;
      this._dragStartTime = 0;
      this._dragCurrentY = 0;
      this._dragFromHandle = false;
      this._isDraggingSheet = false;
      this._dragTouchMoveBound = null;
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
        if (e.key === "Escape") {
          if (this._activeSheet) {
            if (this._hasOpenNestedPopup()) return;
            this._closeSheet();
          } else if (this._moreOpen || this._zonePickerOpen) {
            this._moreOpen = false;
            this._zonePickerOpen = false;
          }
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
      if (this._dockObserver) {
        this._dockObserver.disconnect();
        this._dockObserver = null;
        this._observedRootEl = null;
      }
    }

    _getEffective(): EffectiveNavbarConfig | null {
      if (!this.config) return null;
      return resolveEffectiveConfig(this.config, this.hass, this._viewportWidth);
    }

    _getEffectivePlayersInfo(): {
      players: NormalizedPlayerState[];
      activePlayers: NormalizedPlayerState[];
      active: NormalizedPlayerState | null;
      playingCount: number;
      hasAnyActive: boolean;
    } {
      const eff = this._getEffective();
      if (!eff || !eff.mediaPlayer.enabled || eff.mediaPlayer.players.length === 0) {
        return { players: [], activePlayers: [], active: null, playingCount: 0, hasAnyActive: false };
      }

      const players = eff.mediaPlayer.players.map((p) => resolvePlayerState(this.hass, p));
      const activeWhen = eff.mediaPlayer.active_when;
      const isAct = (p: NormalizedPlayerState) =>
        activeWhen === "playing_or_paused" ? p.isPlaying || p.isPaused : p.isPlaying;

      const activePlaying = players.filter((p) => p.isPlaying && !p.isGroupChild);
      const playingCount = activePlaying.length || players.filter((p) => p.isPlaying).length;
      const anyActive = players.some(isAct);

      // Active players list for quick switching strictly respects media_player.active_when
      const activeCoordinators = players.filter((p) => isAct(p) && !p.isGroupChild);
      const activePlayers =
        activeCoordinators.length > 0 ? [...activeCoordinators] : players.filter(isAct);

      // Keep a sticky paused speaker pinned if the user paused it from the navbar
      const sticky = this._stickyPausedSpeakerId
        ? players.find((p) => p.entityId === this._stickyPausedSpeakerId) || null
        : null;
      const stickyValid = Boolean(sticky && (sticky.isPaused || sticky.isPlaying));
      if (stickyValid && sticky && !activePlayers.some((p) => p.entityId === sticky.entityId)) {
        activePlayers.unshift(sticky);
      }

      const pickPriorityPlayer = (pool: NormalizedPlayerState[]): NormalizedPlayerState | null => {
        const playingLeader = pool.find((p) => p.isPlaying && !p.isGroupChild);
        if (playingLeader) return playingLeader;
        const anyPlaying = pool.find((p) => p.isPlaying);
        if (anyPlaying) return anyPlaying;
        if (activeWhen === "playing_or_paused") {
          const pausedLeader = pool.find((p) => p.isPaused && !p.isGroupChild);
          if (pausedLeader) return pausedLeader;
          const anyPaused = pool.find((p) => p.isPaused);
          if (anyPaused) return anyPaused;
        }
        return null;
      };

      let active: NormalizedPlayerState | null = null;
      if (stickyValid && sticky) {
        active = sticky;
      } else if (this._manualSpeakerId) {
        const manual = players.find((p) => p.entityId === this._manualSpeakerId);
        if (manual && (isAct(manual) || !anyActive)) {
          active = manual;
        }
      }
      if (!active) active = pickPriorityPlayer(players);
      if (!active && eff.mediaPlayer.default_entity) {
        active = players.find((p) => p.entityId === eff.mediaPlayer.default_entity) || null;
      }
      if (!active) active = players[0] || null;

      return {
        players,
        activePlayers,
        active,
        playingCount,
        hasAnyActive: anyActive || stickyValid,
      };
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
      const offset = eff.autoPadding.offset_px ?? 28;

      if (eff.autoPadding.enabled && rootEl) {
        const rect = rootEl.getBoundingClientRect();
        if (eff.position === "bottom") {
          bottomPx = eff.autoPadding.bottom_px ?? Math.ceil(rect.height + offset);
        } else if (eff.position === "top") {
          topPx = eff.autoPadding.top_px ?? Math.ceil(rect.height + offset);
        } else {
          railPx = eff.autoPadding.rail_px ?? Math.ceil(rect.width + 16);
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

    _observeDockSize(): void {
      if (typeof ResizeObserver === "undefined") return;
      const rootEl = this.shadowRoot?.querySelector(".pn-root");
      if (!rootEl || rootEl === this._observedRootEl) return;
      if (!this._dockObserver) {
        this._dockObserver = new ResizeObserver(() => this._emitMetrics());
      } else if (this._observedRootEl) {
        this._dockObserver.unobserve(this._observedRootEl);
      }
      this._dockObserver.observe(rootEl);
      this._observedRootEl = rootEl;
    }

    _bindSheetDragListeners(): void {
      const sheetEl = this.shadowRoot?.querySelector(".popup-sheet") as HTMLElement | null;
      if (!sheetEl || (sheetEl as any).__pnDragBound) return;
      (sheetEl as any).__pnDragBound = true;

      const isInteractiveTarget = (ev: Event): boolean => {
        const path = ev.composedPath ? ev.composedPath() : [];
        for (const node of path) {
          if (node === sheetEl) break;
          if (!(node instanceof HTMLElement)) continue;
          const tag = node.tagName;
          if (tag === "BUTTON" || tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA" || tag === "A") {
            return true;
          }
          if (node.classList?.contains("dimmer-range") || node.classList?.contains("slider-track") || node.getAttribute("role") === "slider") {
            return true;
          }
        }
        return false;
      };

      const ownHandle = sheetEl.querySelector(":scope > .sheet-drag-handle");
      const ownHeader = sheetEl.querySelector(":scope > .popup-header");
      const isHandleTarget = (ev: Event): boolean => {
        const path = ev.composedPath ? ev.composedPath() : [];
        for (const node of path) {
          if (node === sheetEl) break;
          if (node === ownHandle || node === ownHeader) {
            return true;
          }
        }
        return false;
      };

      const isNestedPopupTarget = (ev: Event): boolean => {
        const path = ev.composedPath ? ev.composedPath() : [];
        for (const node of path) {
          if (node === sheetEl) break;
          if (!(node instanceof HTMLElement)) continue;
          if (
            node.classList?.contains("popup-overlay") ||
            node.classList?.contains("popup-content") ||
            node.getAttribute("role") === "dialog" ||
            node.getAttribute("aria-modal") === "true"
          ) {
            return true;
          }
        }
        return false;
      };

      const isAtScrollTop = (ev: Event): boolean => {
        const path = ev.composedPath ? ev.composedPath() : [];
        for (const node of path) {
          if (node === sheetEl) break;
          if (node instanceof HTMLElement) {
            const st = node.scrollTop;
            if (typeof st === "number" && st > 1) return false;
          }
        }
        const body = sheetEl.querySelector(".popup-body") as HTMLElement | null;
        if (body && body.scrollTop > 1) return false;
        return true;
      };

      const finishDrag = () => {
        if (this._dragStartY === null) return;
        const dy = this._dragCurrentY;
        const dt = Math.max(1, Date.now() - this._dragStartTime);
        const vy = dy / dt;
        const wasDragging = this._isDraggingSheet;

        this._dragStartY = null;
        this._dragStartX = null;
        this._dragCurrentY = 0;
        this._dragFromHandle = false;
        this._isDraggingSheet = false;

        const backdrop = this.shadowRoot?.querySelector(".popup-backdrop") as HTMLElement | null;

        if (!wasDragging) return;

        if (dy > 80 || vy > 0.45) {
          sheetEl.style.transition = "transform 180ms cubic-bezier(0.32, 0, 0.67, 0)";
          sheetEl.style.transform = "translateY(100%)";
          if (backdrop) {
            backdrop.style.transition = "opacity 180ms ease-out";
            backdrop.style.opacity = "0";
          }
          window.setTimeout(() => this._closeSheet(), 175);
        } else {
          sheetEl.style.transition = "transform 240ms cubic-bezier(0.32, 1.15, 0.3, 1)";
          sheetEl.style.transform = "";
          if (backdrop) {
            backdrop.style.transition = "opacity 200ms ease-out";
            backdrop.style.opacity = "";
          }
          window.setTimeout(() => {
            if (sheetEl) sheetEl.style.transition = "";
            if (backdrop) backdrop.style.transition = "";
          }, 250);
        }
      };

      sheetEl.addEventListener(
        "touchstart",
        (e: TouchEvent) => {
          if (e.touches.length !== 1) return;
          if (isNestedPopupTarget(e)) return;
          if (isInteractiveTarget(e)) return;
          const handle = isHandleTarget(e);
          if (!handle && !isAtScrollTop(e)) return;
          this._dragStartY = e.touches[0].clientY;
          this._dragStartX = e.touches[0].clientX;
          this._dragStartTime = Date.now();
          this._dragCurrentY = 0;
          this._dragFromHandle = handle;
          this._isDraggingSheet = false;
        },
        { passive: true }
      );

      sheetEl.addEventListener(
        "touchmove",
        (e: TouchEvent) => {
          if (this._dragStartY === null || this._dragStartX === null || e.touches.length !== 1) return;
          const dy = e.touches[0].clientY - this._dragStartY;
          const dx = e.touches[0].clientX - this._dragStartX;

          if (!this._isDraggingSheet) {
            if (dy < 0) {
              // Scrolling up inside content -> abort drag capture
              this._dragStartY = null;
              return;
            }
            const threshold = this._dragFromHandle ? 6 : 12;
            const ratio = this._dragFromHandle ? 1.0 : 1.3;
            if (dy > threshold && dy > Math.abs(dx) * ratio) {
              if (!this._dragFromHandle && !isAtScrollTop(e)) {
                this._dragStartY = null;
                return;
              }
              this._isDraggingSheet = true;
            } else if (Math.abs(dx) > 16) {
              this._dragStartY = null;
              return;
            } else {
              return;
            }
          }

          if (e.cancelable) e.preventDefault();
          const clamped = Math.max(0, dy);
          this._dragCurrentY = clamped;
          sheetEl.style.transition = "none";
          sheetEl.style.transform = `translateY(${clamped}px)`;
          const backdrop = this.shadowRoot?.querySelector(".popup-backdrop") as HTMLElement | null;
          if (backdrop) {
            backdrop.style.transition = "none";
            backdrop.style.opacity = String(Math.max(0.15, 1 - clamped / 420));
          }
        },
        { passive: false }
      );

      sheetEl.addEventListener("touchend", finishDrag, { passive: true });
      sheetEl.addEventListener("touchcancel", finishDrag, { passive: true });
    }

    updated(): void {
      this._syncArtworkPalette();
      this._syncSheetCard();
      this._observeDockSize();
      this._bindSheetDragListeners();
      this._emitMetrics();
    }

    _openSheet(mode: "media" | "card", action?: SheetCardAction): void {
      this._moreOpen = false;
      this._zonePickerOpen = false;
      this._activeSheet = mode;
      this._activeSheetAction = action || null;
      this._sheetMediaEntityId =
        mode === "media" ? this._getEffectivePlayersInfo().active?.entityId || null : null;
      this._mountedCardKey = "";
    }

    _hasOpenNestedPopup(): boolean {
      const sr = this._mountedCard?.shadowRoot;
      if (!sr) return false;
      return Boolean(sr.querySelector('.popup-overlay, [role="dialog"][aria-modal="true"]'));
    }

    _closeSheet(): void {
      this._activeSheet = null;
      this._activeSheetAction = null;
      this._sheetMediaEntityId = null;
      this._stickyPausedSpeakerId = null;
      this._mountedCard = null;
      this._mountedCardKey = "";
      this._isDraggingSheet = false;
      this._dragStartY = null;
    }

    _buildMediaCardConfig(eff: EffectiveNavbarConfig): Record<string, unknown> {
      const info = this._getEffectivePlayersInfo();
      const targetEntity =
        this._sheetMediaEntityId ||
        info.active?.entityId ||
        eff.mediaPlayer.default_entity ||
        eff.mediaPlayer.players[0]?.entity_id;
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
      if (!container || !this._activeSheet) {
        return;
      }

      const eff = this._getEffective();
      if (!eff) return;

      let cardCfg: Record<string, unknown> | null = null;
      let key = "";

      if (this._activeSheet === "media") {
        cardCfg = this._buildMediaCardConfig(eff);
        key = "media";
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
      if (this._activeSheet === "media") {
        const pool = info.players;
        if (pool.length <= 1) return;
        const curId = this._sheetMediaEntityId || info.active?.entityId;
        const curIdx = pool.findIndex((p) => p.entityId === curId);
        const nextIdx = ((curIdx >= 0 ? curIdx : 0) + dir + pool.length) % pool.length;
        const nextId = pool[nextIdx].entityId;
        this._sheetMediaEntityId = nextId;
        this._manualSpeakerId = nextId;
        this._stickyPausedSpeakerId = null;
        this._mountedCard?.setActiveRoom?.(nextId);
        return;
      }
      const pool = info.activePlayers.length > 1 ? info.activePlayers : info.players;
      if (pool.length <= 1) return;
      const curIdx = pool.findIndex((p) => p.entityId === info.active?.entityId);
      const nextIdx = ((curIdx >= 0 ? curIdx : 0) + dir + pool.length) % pool.length;
      this._stickyPausedSpeakerId = null;
      this._manualSpeakerId = pool[nextIdx].entityId;
    }

    _selectSpeaker(entityId: string, e?: Event): void {
      e?.stopPropagation();
      this._stickyPausedSpeakerId = null;
      this._manualSpeakerId = entityId;
      this._zonePickerOpen = false;
    }

    async _togglePlayPause(e: Event, entityId?: string): Promise<void> {
      e.stopPropagation();
      if (!this.hass) return;
      const info = this._getEffectivePlayersInfo();
      const targetId = entityId || info.active?.entityId;
      if (!targetId) return;
      const player = info.players.find((p) => p.entityId === targetId) || null;
      const hwSt = this.hass.states?.[targetId];
      const hwAttrs = hwSt?.attributes || {};
      const maId = player?.maEntityId || null;
      const maSt = maId ? this.hass.states?.[maId] : undefined;
      const maAttrs = maSt?.attributes || {};

      if (player?.isPlaying) {
        this._stickyPausedSpeakerId = player.entityId;
        this._manualSpeakerId = player.entityId;
        if (maId && maSt?.state === "playing") {
          await this.hass.callService("media_player", "media_pause", { entity_id: maId });
        } else {
          await this.hass.callService("media_player", "media_pause", { entity_id: targetId });
        }
        return;
      }

      const hwContentId = typeof hwAttrs.media_content_id === "string" ? hwAttrs.media_content_id : "";
      const isMaStreamUrl = /^https?:\/\/[^/]+:\d+\/(?:single|flow|multi)\//i.test(hwContentId);
      const isMaPlaylist = String(hwAttrs.media_playlist || "").toLowerCase() === "music assistant";
      const maIsActive = maSt?.state === "playing" || maSt?.state === "paused";
      const usingMaFallbackTrack =
        !hwAttrs.media_title && Boolean(maAttrs.media_title || maAttrs.media_content_id);
      const isMaTrackSynced = Boolean(
        maAttrs.media_content_id &&
          (!hwAttrs.media_title || maAttrs.media_title === hwAttrs.media_title)
      );
      const preferMaPlayback = Boolean(
        maId &&
          (maIsActive ||
            isMaPlaylist ||
            isMaStreamUrl ||
            usingMaFallbackTrack ||
            isMaTrackSynced)
      );

      if (preferMaPlayback && maId) {
        const maUri = String(maAttrs.media_content_id || "");
        const canReplayUri = Boolean(maUri && !/^https?:\/\//i.test(maUri));
        const hasActiveQueue = Boolean(maAttrs.active_queue);
        if (maSt?.state === "idle" && !hasActiveQueue && canReplayUri) {
          await this.hass.callService(
            "music_assistant",
            "play_media",
            { media_id: maUri, enqueue: "play" },
            { entity_id: maId }
          );
          return;
        }
        try {
          await this.hass.callService("media_player", "media_play", { entity_id: maId });
        } catch (err) {
          if (maSt?.state === "idle" && canReplayUri) {
            await this.hass.callService(
              "music_assistant",
              "play_media",
              { media_id: maUri, enqueue: "play" },
              { entity_id: maId }
            );
          } else {
            throw err;
          }
        }
        return;
      }

      await this.hass.callService("media_player", "media_play_pause", { entity_id: targetId });
    }

    _nextTrack(e: Event, player?: NormalizedPlayerState | null): void {
      e.stopPropagation();
      if (!this.hass) return;
      const p = player || this._getEffectivePlayersInfo().active;
      if (!p) return;
      const maSt = p.maEntityId ? this.hass.states?.[p.maEntityId] : undefined;
      const targetId =
        p.maEntityId && maSt && (maSt.state === "playing" || maSt.state === "paused")
          ? p.maEntityId
          : p.entityId;
      if (!targetId) return;
      void this.hass.callService("media_player", "media_next_track", { entity_id: targetId });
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
      this._moreOpen = false;
      this._zonePickerOpen = false;
      if (route.tap_action) {
        executeNavbarAction(this as unknown as HTMLElement, this.hass, route.tap_action, (sa) => this._openSheet("card", sa));
      } else if (route.url) {
        navigateToPath(route.url);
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
      const hasMultipleActive = info.activePlayers.length > 1;

      return html`
        <div class="accessory-row">
          ${this._zonePickerOpen && hasMultipleActive
            ? html`
                <div
                  class="zone-popover ${this._artworkPalette ? "has-art-palette" : ""}"
                  style="${palStyle}"
                  role="menu"
                  aria-label="Active Speakers"
                >
                  ${info.activePlayers.map((p) => {
                    const isSelected = p.entityId === info.active?.entityId;
                    return html`
                      <div
                        class="zone-popover-row ${isSelected ? "active" : ""}"
                        role="menuitem"
                        tabindex="0"
                        @click=${(e: Event) => this._selectSpeaker(p.entityId, e)}
                      >
                        <span class="zone-popover-thumb">
                          ${p.artworkUrl
                            ? html`<img src="${p.artworkUrl}" alt="" />`
                            : html`<ha-icon icon="mdi:speaker"></ha-icon>`}
                        </span>
                        <div class="zone-popover-meta">
                          <span class="zone-popover-name">${p.name}</span>
                          <span class="zone-popover-track">${p.title}${p.subtitle && p.subtitle !== p.name ? ` · ${p.subtitle}` : ""}</span>
                        </div>
                        <button
                          class="media-ctrl-btn ${p.isPlaying ? "primary" : ""}"
                          aria-label="${p.isPlaying ? "Pause" : "Play"} ${p.name}"
                          @click=${(e: Event) => this._togglePlayPause(e, p.entityId)}
                        >
                          <ha-icon icon="${p.isPlaying ? "mdi:pause" : "mdi:play"}"></ha-icon>
                        </button>
                      </div>
                    `;
                  })}
                </div>
              `
            : ""}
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
                      this._touchStartY = e.touches[0]?.clientY ?? null;
                    }}
                    @touchend=${(e: TouchEvent) => {
                      if (this._touchStartX === null || this._touchStartY === null) return;
                      const endX = e.changedTouches[0]?.clientX ?? this._touchStartX;
                      const endY = e.changedTouches[0]?.clientY ?? this._touchStartY;
                      const dx = endX - this._touchStartX;
                      const dy = endY - this._touchStartY;
                      this._touchStartX = null;
                      this._touchStartY = null;
                      if (hasMultipleActive && Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.2) {
                        this._mediaSwiped = true;
                        this._cycleSpeaker(dx < 0 ? 1 : -1);
                        window.setTimeout(() => {
                          this._mediaSwiped = false;
                        }, 320);
                      }
                    }}
                    @click=${() => {
                      if (this._mediaSwiped) {
                        this._mediaSwiped = false;
                        return;
                      }
                      this._openSheet("media");
                    }}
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
                        ${hasMultipleActive
                          ? html`
                              <button
                                class="zone-chip"
                                title="Choose active speaker"
                                aria-label="Choose active speaker"
                                @click=${(e: Event) => {
                                  e.stopPropagation();
                                  this._moreOpen = false;
                                  this._zonePickerOpen = !this._zonePickerOpen;
                                }}
                              >
                                ${info.activePlayers.length} ${eff.mediaPlayer.active_when === "playing_or_paused" ? "active" : "playing"}
                                <ha-icon icon="mdi:chevron-up" style="--mdc-icon-size:12px;"></ha-icon>
                              </button>
                            `
                          : ""}
                      </span>
                      ${hasMultipleActive
                        ? html`
                            <div class="media-dots" aria-hidden="true">
                              ${info.activePlayers.map(
                                (p) => html`<span class="media-dot ${p.entityId === info.active?.entityId ? "active" : ""}"></span>`
                              )}
                            </div>
                          `
                        : ""}
                    </div>
                    <div class="media-ctrls">
                      <button
                        class="media-ctrl-btn primary"
                        title="${info.active?.isPlaying ? "Pause" : "Play"}"
                        aria-label="${info.active?.isPlaying ? "Pause" : "Play"}"
                        @touchstart=${(e: Event) => e.stopPropagation()}
                        @touchend=${(e: Event) => e.stopPropagation()}
                        @click=${(e: Event) => this._togglePlayPause(e)}
                      >
                        <ha-icon icon="${info.active?.isPlaying ? "mdi:pause" : "mdi:play"}"></ha-icon>
                      </button>
                      ${info.active?.canNext
                        ? html`
                            <button
                              class="media-ctrl-btn"
                              title="Next track"
                              aria-label="Next track"
                              @touchstart=${(e: Event) => e.stopPropagation()}
                              @touchend=${(e: Event) => e.stopPropagation()}
                              @click=${(e: Event) => this._nextTrack(e, info.active)}
                            >
                              <ha-icon icon="mdi:skip-next"></ha-icon>
                            </button>
                          `
                        : ""}
                    </div>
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

      const isMedia = this._activeSheet === "media";
      const fillHeight = isMedia || !!this._activeSheetAction?.fill_height;
      const info = isMedia ? this._getEffectivePlayersInfo() : null;
      const sheetActive =
        isMedia && info
          ? (this._sheetMediaEntityId
              ? info.players.find((p) => p.entityId === this._sheetMediaEntityId)
              : null) || info.active
          : null;
      const palStyle =
        isMedia && eff.mediaPlayer.use_art_colors && info?.hasAnyActive
          ? paletteToInlineStyle(this._artworkPalette)
          : "";
      const title = isMedia
        ? sheetActive?.name || "Media Player"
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
            @passable-media-room-changed=${(e: CustomEvent) => {
              const eid = e.detail?.entityId;
              if (eid) {
                this._sheetMediaEntityId = eid;
                this._manualSpeakerId = eid;
                this._stickyPausedSpeakerId = null;
              }
            }}
          >
            <div class="sheet-drag-handle"></div>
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

    _estimateNavItemWidth(label: string, showLabels: boolean): number {
      if (!showLabels) return 56;
      return Math.max(56, Math.min(76, Math.ceil(14 + label.length * 6.5)));
    }

    _estimateStandaloneButtonsWidth(
      buttons: StandaloneButtonConfig[],
      style: "floating" | "docked"
    ): number {
      const visible = buttons.filter((btn) => {
        if (!btn.hide_when_zero) return true;
        const badge = evaluateBadgeRules(this.hass, btn.badge_rules, btn.count_entity);
        const count = getEntityNumericCount(this.hass, btn.count_entity);
        return count > 0 || badge.show;
      });
      if (!visible.length) return 0;

      const groups = new Map<string, StandaloneButtonConfig[]>();
      const slots: Array<
        { type: "single"; btn: StandaloneButtonConfig } | { type: "group"; btns: StandaloneButtonConfig[] }
      > = [];
      for (const b of visible) {
        if (b.group) {
          if (!groups.has(b.group)) {
            const arr: StandaloneButtonConfig[] = [];
            groups.set(b.group, arr);
            slots.push({ type: "group", btns: arr });
          }
          groups.get(b.group)!.push(b);
        } else {
          slots.push({ type: "single", btn: b });
        }
      }

      const clusterGap = style === "floating" ? 8 : 4;
      let total = 0;
      for (const slot of slots) {
        if (slot.type === "single") {
          const b = slot.btn;
          const btnW = b.label
            ? Math.max(52, Math.ceil(28 + 20 + 6 + b.label.length * 7.5))
            : style === "docked"
              ? 44
              : 52;
          total += btnW + 2 + clusterGap;
        } else {
          let groupInner = 0;
          for (let i = 0; i < slot.btns.length; i++) {
            const b = slot.btns[i];
            const btnW = b.label
              ? Math.max(44, Math.ceil(28 + 20 + 6 + b.label.length * 7.5))
              : 44;
            groupInner += btnW + (i > 0 ? 2 : 0);
          }
          total += 14 + groupInner + clusterGap;
        }
      }
      return total;
    }

    _computePrimaryRouteCount(
      eff: EffectiveNavbarConfig,
      leadingStandalone: StandaloneButtonConfig[],
      trailingStandalone: StandaloneButtonConfig[]
    ): number {
      const totalRoutes = eff.routes.length;
      if (totalRoutes === 0) return 0;

      const configuredMax =
        eff.isMobile && eff.mobileMaxRoutes > 0
          ? Math.min(totalRoutes, eff.mobileMaxRoutes)
          : totalRoutes;

      if (eff.position === "left" || eff.position === "right") {
        return configuredMax;
      }

      const outerPad = (eff.style === "floating" ? 20 : 12) + 4;
      const standaloneW =
        this._estimateStandaloneButtonsWidth(leadingStandalone, eff.style) +
        this._estimateStandaloneButtonsWidth(trailingStandalone, eff.style);
      const availableForNav = Math.max(0, this._viewportWidth - outerPad - standaloneW);

      const measureRoutesWidth = (routes: NavbarRouteConfig[], includeMore: boolean): number => {
        const segs: NavbarRouteConfig[][] = [];
        let cur: NavbarRouteConfig[] = [];
        for (const r of routes) {
          if (r.segment_break && cur.length > 0) {
            segs.push(cur);
            cur = [];
          }
          cur.push(r);
        }
        if (cur.length > 0) segs.push(cur);
        if (segs.length === 0) segs.push([]);

        const segChrome = eff.style === "floating" ? 14 : 4;
        const betweenSegs = eff.style === "floating" ? 8 : 9;
        let width = 0;

        for (let sIdx = 0; sIdx < segs.length; sIdx++) {
          if (sIdx > 0) width += betweenSegs;
          const seg = segs[sIdx];
          let segW = segChrome;
          for (let i = 0; i < seg.length; i++) {
            segW += this._estimateNavItemWidth(seg[i].label, eff.showLabels) + (i > 0 ? 2 : 0);
          }
          if (includeMore && sIdx === segs.length - 1) {
            segW += (seg.length > 0 ? 2 : 0) + this._estimateNavItemWidth(eff.moreLabel, eff.showLabels);
          }
          width += segW;
        }
        return width;
      };

      if (configuredMax >= totalRoutes && measureRoutesWidth(eff.routes, false) <= availableForNav) {
        return totalRoutes;
      }

      const upper = Math.min(configuredMax, totalRoutes - 1);
      for (let k = upper; k >= 1; k--) {
        if (measureRoutesWidth(eff.routes.slice(0, k), true) <= availableForNav) {
          return k;
        }
      }
      return 1;
    }

    render(): unknown {
      const eff = this._getEffective();
      if (!eff || !eff.enabled) return html``;

      const leadingStandalone = eff.standaloneButtons.filter((b) => b.placement === "leading");
      const trailingStandalone = eff.standaloneButtons.filter((b) => b.placement !== "leading");

      const primaryCount = this._computePrimaryRouteCount(eff, leadingStandalone, trailingStandalone);
      const useOverflow = primaryCount < eff.routes.length;
      const primaryRoutes = eff.routes.slice(0, primaryCount);
      const overflowRoutes = eff.routes.slice(primaryCount);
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

      const rootCls = [
        "pn-root",
        `pos-${eff.position}`,
        `style-${eff.style}`,
        eff.glass ? "glass" : "",
        this._moreOpen || this._zonePickerOpen ? "has-popover" : "",
      ]
        .filter(Boolean)
        .join(" ");

      const showAccessoryRow = eff.position === "bottom" || eff.position === "top";

      return html`
        ${this._moreOpen || this._zonePickerOpen
          ? html`<div
              class="popover-scrim"
              @click=${() => {
                this._moreOpen = false;
                this._zonePickerOpen = false;
              }}
            ></div>`
          : ""}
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
                          class="nav-item ${overflowActive || this._moreOpen ? "active" : ""} ${eff.showLabels ? "" : "no-label"}"
                          aria-label="${eff.moreLabel}"
                          aria-expanded="${this._moreOpen ? "true" : "false"}"
                          @click=${() => {
                            this._zonePickerOpen = false;
                            this._moreOpen = !this._moreOpen;
                          }}
                        >
                          <ha-ripple></ha-ripple>
                          <span class="nav-pill-indicator">
                            <ha-icon icon="${this._moreOpen ? "mdi:close" : eff.moreIcon}"></ha-icon>
                            ${this._moreOpen ? "" : this._renderBadge(overflowBadge)}
                          </span>
                          ${eff.showLabels ? html`<span class="nav-label">${eff.moreLabel}</span>` : ""}
                        </button>
                      `
                    : ""}
                </div>
              `
            )}
            ${useOverflow && this._moreOpen
              ? html`
                  <div class="more-popover" role="menu" aria-label="${eff.moreLabel}">
                    ${overflowRoutes.map((r) => this._renderNavItem(r, eff.showLabels))}
                  </div>
                `
              : ""}
            ${this._renderStandaloneSlots(trailingStandalone)}
          </nav>
        </div>
        ${this._renderSheet(eff)}
      `;
    }
  };
}
