/* eslint-disable @typescript-eslint/no-explicit-any */

export interface HaLitBundle {
  LitElement: any;
  html: (strings: TemplateStringsArray, ...values: unknown[]) => unknown;
  css: (strings: TemplateStringsArray, ...values: unknown[]) => unknown;
}

export function getHaLit(): HaLitBundle | null {
  const base =
    customElements.get("ha-panel-lovelace") ||
    customElements.get("hui-entities-card") ||
    customElements.get("hui-masonry-view") ||
    customElements.get("hc-main");
  if (!base) return null;
  const LitElement = Object.getPrototypeOf(base);
  if (!LitElement || !LitElement.prototype?.html || !LitElement.prototype?.css) {
    return null;
  }
  return {
    LitElement,
    html: LitElement.prototype.html,
    css: LitElement.prototype.css,
  };
}

export function whenHaLitReady(cb: (lit: HaLitBundle) => void): void {
  const immediate = getHaLit();
  if (immediate) {
    cb(immediate);
    return;
  }
  void Promise.race([
    customElements.whenDefined("ha-panel-lovelace"),
    customElements.whenDefined("hui-entities-card"),
    customElements.whenDefined("hui-masonry-view"),
    customElements.whenDefined("hc-main"),
  ]).then(() => {
    const resolved = getHaLit();
    if (resolved) {
      cb(resolved);
    } else {
      setTimeout(() => whenHaLitReady(cb), 50);
    }
  });
}
