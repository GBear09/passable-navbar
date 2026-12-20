import { BadgeCondition, BadgeRule, BadgeSeverity, EvaluatedBadge, HomeAssistant, NavbarRouteConfig } from "./types";

const SEVERITY_RANK: Record<BadgeSeverity, number> = {
  danger: 4,
  warning: 3,
  info: 2,
  primary: 2,
  success: 1,
};

function readValue(hass: HomeAssistant, entityId: string, attribute?: string): unknown {
  const st = hass?.states?.[entityId];
  if (!st) return undefined;
  if (attribute) return st.attributes?.[attribute];
  return st.state;
}

export function evaluateCondition(hass: HomeAssistant | undefined, cond: BadgeCondition): boolean {
  if (!hass) return false;

  if (Array.isArray(cond.all) && cond.all.length > 0) {
    if (!cond.all.every((c) => evaluateCondition(hass, c))) return false;
  }

  if (Array.isArray(cond.any) && cond.any.length > 0) {
    if (!cond.any.some((c) => evaluateCondition(hass, c))) return false;
  }

  if (!cond.entity) {
    // Pure compound condition
    return !!(
      (Array.isArray(cond.all) && cond.all.length > 0) ||
      (Array.isArray(cond.any) && cond.any.length > 0)
    );
  }

  const raw = readValue(hass, cond.entity, cond.attribute);
  if (raw === undefined) return false;

  const strVal = String(raw);
  const strLower = strVal.toLowerCase();

  if (cond.state !== undefined) {
    if (strLower !== String(cond.state).toLowerCase()) return false;
  }

  if (Array.isArray(cond.state_in) && cond.state_in.length > 0) {
    const matched = cond.state_in.some((v) => String(v).toLowerCase() === strLower);
    if (!matched) return false;
  }

  if (Array.isArray(cond.state_not_in) && cond.state_not_in.length > 0) {
    const excluded = cond.state_not_in.some((v) => String(v).toLowerCase() === strLower);
    if (excluded) return false;
  }

  if (cond.above !== undefined || cond.below !== undefined) {
    const num = Number(raw);
    if (!Number.isFinite(num)) return false;
    if (cond.above !== undefined && !(num > cond.above)) return false;
    if (cond.below !== undefined && !(num < cond.below)) return false;
  }

  if (cond.regex) {
    try {
      const re = new RegExp(cond.regex, "i");
      if (!re.test(strVal)) return false;
    } catch {
      return false;
    }
  }

  return true;
}

export function getEntityNumericCount(hass: HomeAssistant | undefined, entityId?: string): number {
  if (!hass || !entityId) return 0;
  const st = hass.states?.[entityId];
  if (!st) return 0;
  const n = Number(st.state);
  return Number.isFinite(n) ? Math.max(0, Math.round(n)) : 0;
}

export function evaluateBadgeRules(
  hass: HomeAssistant | undefined,
  rules?: BadgeRule[],
  fallbackCountEntity?: string
): EvaluatedBadge {
  let best: EvaluatedBadge | null = null;
  let bestRank = -1;

  if (Array.isArray(rules) && hass) {
    for (const rule of rules) {
      const hasCond =
        rule.entity ||
        (Array.isArray(rule.all) && rule.all.length > 0) ||
        (Array.isArray(rule.any) && rule.any.length > 0);
      if (hasCond && !evaluateCondition(hass, rule)) continue;

      const sev: BadgeSeverity = rule.severity || "primary";
      const rank = SEVERITY_RANK[sev] ?? 1;
      let text = rule.text;
      if (!text && rule.count_entity) {
        const count = getEntityNumericCount(hass, rule.count_entity);
        if (count > 0) text = count > 99 ? "99+" : String(count);
      }

      if (!best || rank > bestRank) {
        bestRank = rank;
        best = {
          show: true,
          severity: sev,
          color: rule.color,
          text,
          icon: rule.icon,
          pulse: rule.pulse,
        };
      }
    }
  }

  if (best) {
    if (!best.text && fallbackCountEntity) {
      const count = getEntityNumericCount(hass, fallbackCountEntity);
      if (count > 0) best.text = count > 99 ? "99+" : String(count);
    }
    return best;
  }

  if (fallbackCountEntity) {
    const count = getEntityNumericCount(hass, fallbackCountEntity);
    if (count > 0) {
      return {
        show: true,
        severity: "primary",
        text: count > 99 ? "99+" : String(count),
      };
    }
  }

  return { show: false, severity: "primary" };
}

export function aggregateOverflowBadge(
  hass: HomeAssistant | undefined,
  routes: NavbarRouteConfig[]
): EvaluatedBadge {
  let best: EvaluatedBadge | null = null;
  let bestRank = -1;

  for (const r of routes) {
    const b = evaluateBadgeRules(hass, r.badge_rules);
    if (!b.show) continue;
    const rank = SEVERITY_RANK[b.severity] ?? 1;
    if (!best || rank > bestRank) {
      bestRank = rank;
      best = {
        show: true,
        severity: b.severity,
        color: b.color,
        pulse: b.pulse,
      };
    }
  }

  return best || { show: false, severity: "primary" };
}
