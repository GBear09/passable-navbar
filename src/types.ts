export type NavbarStyle = "floating" | "docked";
export type NavbarPosition = "bottom" | "left" | "right" | "top";
export type BadgeSeverity = "danger" | "warning" | "info" | "success" | "primary";
export type ShowOn = "all" | "mobile" | "desktop" | "never";
export type StandaloneVariant = "surface" | "tonal" | "primary";
export type MediaIdleMode = "quick_launch" | "default_player" | "hide";

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
  last_changed?: string;
  last_updated?: string;
}

export interface HassUser {
  id?: string;
  name?: string;
  is_admin?: boolean;
  is_owner?: boolean;
}

export interface HomeAssistant {
  states: Record<string, HassEntity>;
  entities?: Record<string, { device_id?: string | null; platform?: string; area_id?: string | null }>;
  user?: HassUser;
  themes?: { darkMode?: boolean };
  language?: string;
  callService: (
    domain: string,
    service: string,
    serviceData?: Record<string, unknown>,
    target?: { entity_id?: string | string[] }
  ) => Promise<unknown>;
  hassUrl?: (path: string) => string;
}

export interface ArtworkPalette {
  url: string;
  dark: boolean;
  bg: string;
  surface: string;
  surfaceHigh: string;
  surfaceHighest: string;
  accent: string;
  onBg: string;
  onMuted: string;
  trackBg: string;
  outline: string;
  primaryContainer: string;
  onPrimaryContainer: string;
}

export interface BadgeCondition {
  entity?: string;
  attribute?: string;
  state?: string | number | boolean;
  state_in?: Array<string | number | boolean>;
  state_not_in?: Array<string | number | boolean>;
  above?: number;
  below?: number;
  regex?: string;
  any?: BadgeCondition[];
  all?: BadgeCondition[];
}

export interface BadgeRule extends BadgeCondition {
  severity?: BadgeSeverity;
  color?: string;
  text?: string;
  count_entity?: string;
  icon?: string;
  pulse?: boolean;
}

export interface EvaluatedBadge {
  show: boolean;
  severity: BadgeSeverity;
  color?: string;
  text?: string;
  icon?: string;
  pulse?: boolean;
}

export interface SheetCardAction {
  action: "sheet_card";
  title?: string;
  subtitle?: string;
  icon?: string;
  max_height?: string;
  fill_height?: boolean;
  card: Record<string, unknown>;
}

export type NavbarAction =
  | { action: "navigate"; navigation_path?: string; url?: string }
  | { action: "url"; url_path?: string; url?: string; new_tab?: boolean }
  | {
      action: "call-service" | "perform-action";
      service?: string;
      perform_action?: string;
      service_data?: Record<string, unknown>;
      data?: Record<string, unknown>;
      target?: { entity_id?: string | string[]; device_id?: string | string[]; area_id?: string | string[] };
    }
  | { action: "more-info"; entity?: string; entity_id?: string }
  | { action: "toggle"; entity?: string; entity_id?: string }
  | SheetCardAction
  | { action: "fire-dom-event"; [key: string]: unknown }
  | { action: "none" };

export interface NavbarRouteConfig {
  id?: string;
  label: string;
  icon: string;
  active_icon?: string;
  url?: string;
  match_paths?: string[];
  match_prefixes?: string[];
  segment_break?: boolean;
  badge_rules?: BadgeRule[];
  tap_action?: NavbarAction;
  hold_action?: NavbarAction;
  hidden?: boolean;
}

export interface StandaloneButtonConfig {
  id?: string;
  icon: string;
  active_icon?: string;
  label?: string;
  tooltip?: string;
  placement?: "leading" | "trailing";
  group?: string;
  variant?: StandaloneVariant;
  badge_rules?: BadgeRule[];
  count_entity?: string;
  hide_when_zero?: boolean;
  tap_action: NavbarAction;
  hold_action?: NavbarAction;
  show_on?: ShowOn;
  hidden?: boolean;
}

export interface MediaBrowserEntry {
  entity_id: string;
  name?: string;
}

export interface MediaPlayerItemConfig {
  entity_id: string;
  name?: string;
  ma_entity_id?: string;
  ma_favorite_button_entity_id?: string;
  speaker_group_entity_id?: string;
  can_be_grouped?: boolean;
  media_browser?: MediaBrowserEntry[];
}

export interface MediaPlayerDockConfig {
  enabled?: boolean;
  show_on?: ShowOn;
  idle_mode?: MediaIdleMode;
  quick_launch_label?: string;
  quick_launch_icon?: string;
  default_entity?: string;
  use_art_colors?: boolean;
  active_when?: "playing" | "playing_or_paused";
  players?: Array<string | MediaPlayerItemConfig>;
  card_options?: Record<string, unknown>;
}

export interface AccessoryActionConfig {
  id?: string;
  icon: string;
  active_icon?: string;
  label?: string;
  show_on?: ShowOn;
  count_entity?: string;
  hide_when_zero?: boolean;
  badge_rules?: BadgeRule[];
  tap_action: NavbarAction;
  hold_action?: NavbarAction;
  hidden?: boolean;
}

export interface AutoPaddingConfig {
  enabled?: boolean;
  bottom_px?: number;
  top_px?: number;
  rail_px?: number;
  offset_px?: number;
}

export interface NavbarProfileConfig {
  name?: string;
  users?: string[];
  min_width?: number;
  max_width?: number;
  style?: NavbarStyle;
  position?: NavbarPosition;
  glass?: boolean;
  show_labels?: boolean;
  mobile_max_routes?: number;
  more_label?: string;
  more_icon?: string;
  auto_padding?: AutoPaddingConfig;
  media_player?: Partial<MediaPlayerDockConfig>;
  accessory_actions?: AccessoryActionConfig[];
  standalone_buttons?: StandaloneButtonConfig[];
  exclude_views?: string[];
  route_overrides?: Record<string, Partial<NavbarRouteConfig>>;
}

export interface PassableNavbarConfig {
  type?: string;
  enabled?: boolean;
  style?: NavbarStyle;
  position?: NavbarPosition;
  glass?: boolean;
  show_labels?: boolean;
  mobile_breakpoint?: number;
  mobile_max_routes?: number;
  more_label?: string;
  more_icon?: string;
  hide_in_edit_mode?: boolean;
  exclude_views?: string[];
  auto_padding?: AutoPaddingConfig;
  routes: NavbarRouteConfig[];
  standalone_buttons?: StandaloneButtonConfig[];
  media_player?: MediaPlayerDockConfig;
  accessory_actions?: AccessoryActionConfig[];
  profiles?: NavbarProfileConfig[];
}

export interface EffectiveNavbarConfig {
  enabled: boolean;
  isMobile: boolean;
  style: NavbarStyle;
  position: NavbarPosition;
  glass: boolean;
  showLabels: boolean;
  mobileMaxRoutes: number;
  moreLabel: string;
  moreIcon: string;
  hideInEditMode: boolean;
  excludeViews: string[];
  autoPadding: {
    enabled: boolean;
    bottom_px?: number;
    top_px?: number;
    rail_px?: number;
    offset_px: number;
  };
  routes: NavbarRouteConfig[];
  standaloneButtons: StandaloneButtonConfig[];
  mediaPlayer: Required<
    Pick<
      MediaPlayerDockConfig,
      "enabled" | "show_on" | "idle_mode" | "quick_launch_label" | "quick_launch_icon" | "use_art_colors" | "active_when"
    >
  > & {
    default_entity?: string;
    players: MediaPlayerItemConfig[];
    card_options: Record<string, unknown>;
  };
  accessoryActions: AccessoryActionConfig[];
}

export interface NormalizedPlayerState {
  config: MediaPlayerItemConfig;
  entityId: string;
  maEntityId: string | null;
  name: string;
  state: string;
  isPlaying: boolean;
  isPaused: boolean;
  isGroupChild: boolean;
  title: string;
  subtitle: string;
  artworkUrl: string;
  duration: number;
  position: number;
  positionUpdatedAt: string | null;
  canNext: boolean;
}

export interface NavbarMetrics {
  position: NavbarPosition;
  style: NavbarStyle;
  bottomPx: number;
  topPx: number;
  railPx: number;
}
