import {
  AccessoryActionConfig,
  EffectiveNavbarConfig,
  HomeAssistant,
  MediaPlayerItemConfig,
  NavbarProfileConfig,
  NavbarRouteConfig,
  PassableNavbarConfig,
  ShowOn,
  StandaloneButtonConfig,
} from "./types";

function matchesShowOn(showOn: ShowOn | undefined, isMobile: boolean): boolean {
  const mode = showOn || "all";
  if (mode === "never") return false;
  if (mode === "all") return true;
  if (mode === "mobile") return isMobile;
  return !isMobile;
}

function matchesUser(profile: NavbarProfileConfig, hass: HomeAssistant | undefined): boolean {
  if (!Array.isArray(profile.users) || profile.users.length === 0) return true;
  const userId = String(hass?.user?.id || "").trim().toLowerCase();
  const userName = String(hass?.user?.name || "").trim().toLowerCase();
  if (!userId && !userName) return false;
  return profile.users.some((u) => {
    const target = String(u).trim().toLowerCase();
    return target && (target === userId || target === userName);
  });
}

function matchesWidth(profile: NavbarProfileConfig, width: number): boolean {
  if (typeof profile.min_width === "number" && width < profile.min_width) return false;
  if (typeof profile.max_width === "number" && width > profile.max_width) return false;
  return true;
}

export function normalizePlayerItems(
  rawPlayers: Array<string | MediaPlayerItemConfig> | undefined
): MediaPlayerItemConfig[] {
  if (!Array.isArray(rawPlayers)) return [];
  const out: MediaPlayerItemConfig[] = [];
  for (const p of rawPlayers) {
    if (typeof p === "string") {
      const id = p.trim();
      if (id) out.push({ entity_id: id, can_be_grouped: true });
    } else if (p && typeof p === "object" && p.entity_id) {
      out.push({
        ...p,
        entity_id: p.entity_id.trim(),
        can_be_grouped: p.can_be_grouped !== false,
      });
    }
  }
  return out;
}

export function resolveEffectiveConfig(
  raw: PassableNavbarConfig,
  hass: HomeAssistant | undefined,
  viewportWidth: number
): EffectiveNavbarConfig {
  const breakpoint = typeof raw.mobile_breakpoint === "number" ? raw.mobile_breakpoint : 768;
  const isMobile = viewportWidth < breakpoint;

  let style = raw.style || "floating";
  let position = raw.position || "bottom";
  let glass = raw.glass !== false;
  let showLabels = raw.show_labels !== false;
  let mobileMaxRoutes = typeof raw.mobile_max_routes === "number" ? raw.mobile_max_routes : 5;
  let moreLabel = raw.more_label || "More";
  let moreIcon = raw.more_icon || "mdi:dots-horizontal";
  let excludeViews = Array.isArray(raw.exclude_views) ? [...raw.exclude_views] : [];
  let autoPadding = {
    enabled: raw.auto_padding?.enabled !== false,
    bottom_px: raw.auto_padding?.bottom_px,
    top_px: raw.auto_padding?.top_px,
    rail_px: raw.auto_padding?.rail_px,
    offset_px: typeof raw.auto_padding?.offset_px === "number" ? raw.auto_padding.offset_px : 28,
  };

  let routes: NavbarRouteConfig[] = Array.isArray(raw.routes)
    ? raw.routes.map((r) => ({ ...r }))
    : [];
  let standaloneButtons: StandaloneButtonConfig[] = Array.isArray(raw.standalone_buttons)
    ? raw.standalone_buttons.map((b) => ({ ...b }))
    : [];
  let accessoryActions: AccessoryActionConfig[] = Array.isArray(raw.accessory_actions)
    ? raw.accessory_actions.map((a) => ({ ...a }))
    : [];

  const rawMp = raw.media_player || {};
  let mpPlayers = normalizePlayerItems(rawMp.players);
  let mpConfig = {
    enabled: rawMp.enabled !== undefined ? rawMp.enabled : mpPlayers.length > 0,
    show_on: (rawMp.show_on || "mobile") as ShowOn,
    idle_mode: rawMp.idle_mode || "quick_launch",
    quick_launch_label: rawMp.quick_launch_label || "Music",
    quick_launch_icon: rawMp.quick_launch_icon || "mdi:music-note",
    default_entity: rawMp.default_entity,
    use_art_colors: rawMp.use_art_colors !== false,
    active_when: rawMp.active_when || "playing",
    players: mpPlayers,
    card_options: { ...(rawMp.card_options || {}) },
  };

  if (Array.isArray(raw.profiles)) {
    for (const profile of raw.profiles) {
      if (!profile) continue;
      if (!matchesUser(profile, hass) || !matchesWidth(profile, viewportWidth)) continue;

      if (profile.style) style = profile.style;
      if (profile.position) position = profile.position;
      if (profile.glass !== undefined) glass = profile.glass;
      if (profile.show_labels !== undefined) showLabels = profile.show_labels;
      if (profile.mobile_max_routes !== undefined) mobileMaxRoutes = profile.mobile_max_routes;
      if (profile.more_label) moreLabel = profile.more_label;
      if (profile.more_icon) moreIcon = profile.more_icon;
      if (Array.isArray(profile.exclude_views)) excludeViews = [...profile.exclude_views];
      if (profile.auto_padding) {
        autoPadding = { ...autoPadding, ...profile.auto_padding };
      }
      if (profile.standalone_buttons) {
        standaloneButtons = profile.standalone_buttons.map((b) => ({ ...b }));
      }
      if (profile.accessory_actions) {
        accessoryActions = profile.accessory_actions.map((a) => ({ ...a }));
      }
      if (profile.media_player) {
        const pm = profile.media_player;
        if (pm.enabled !== undefined) mpConfig.enabled = pm.enabled;
        if (pm.show_on) mpConfig.show_on = pm.show_on;
        if (pm.idle_mode) mpConfig.idle_mode = pm.idle_mode;
        if (pm.quick_launch_label) mpConfig.quick_launch_label = pm.quick_launch_label;
        if (pm.quick_launch_icon) mpConfig.quick_launch_icon = pm.quick_launch_icon;
        if (pm.default_entity) mpConfig.default_entity = pm.default_entity;
        if (pm.use_art_colors !== undefined) mpConfig.use_art_colors = pm.use_art_colors;
        if (pm.active_when) mpConfig.active_when = pm.active_when;
        if (pm.players) mpConfig.players = normalizePlayerItems(pm.players);
        if (pm.card_options) mpConfig.card_options = { ...mpConfig.card_options, ...pm.card_options };
      }
      if (profile.route_overrides) {
        routes = routes.map((route) => {
          const keyById = route.id ? profile.route_overrides?.[route.id] : undefined;
          const keyByLabel = profile.route_overrides?.[route.label.toLowerCase()];
          const override = keyById || keyByLabel;
          return override ? { ...route, ...override } : route;
        });
      }
    }
  }

  routes = routes.filter((r) => !r.hidden);
  standaloneButtons = standaloneButtons.filter((b) => !b.hidden && matchesShowOn(b.show_on, isMobile));
  accessoryActions = accessoryActions.filter((a) => !a.hidden && matchesShowOn(a.show_on, isMobile));
  mpConfig.enabled = mpConfig.enabled && mpConfig.players.length > 0 && matchesShowOn(mpConfig.show_on, isMobile);

  return {
    enabled: raw.enabled !== false,
    isMobile,
    style,
    position,
    glass,
    showLabels,
    mobileMaxRoutes,
    moreLabel,
    moreIcon,
    hideInEditMode: raw.hide_in_edit_mode !== false,
    excludeViews,
    autoPadding,
    routes,
    standaloneButtons,
    mediaPlayer: mpConfig,
    accessoryActions,
  };
}
