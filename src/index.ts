import { createNavbarCardClass } from "./card";
import { createNavbarEditorClass } from "./editor";
import { startGlobalNavbarController } from "./global-controller";
import { whenHaLitReady } from "./lit";
import { createNavbarShellClass } from "./shell";

declare global {
  interface Window {
    customCards?: Array<Record<string, unknown>>;
  }
}

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "passable-navbar-card")) {
  window.customCards.push({
    type: "passable-navbar-card",
    name: "Passable Navbar",
    description:
      "Material 3 Expressive hybrid global & card navbar with float/dock modes, segmented pills, standalone buttons, album-art mini-player quick-launch, and zero-scroll Passable card sheets.",
    preview: false,
  });
}

whenHaLitReady((lit) => {
  if (!customElements.get("passable-navbar-shell")) {
    customElements.define("passable-navbar-shell", createNavbarShellClass(lit));
  }
  if (!customElements.get("passable-navbar-card-editor")) {
    customElements.define("passable-navbar-card-editor", createNavbarEditorClass(lit));
  }
  if (!customElements.get("passable-navbar-card")) {
    customElements.define("passable-navbar-card", createNavbarCardClass(lit));
  }
  startGlobalNavbarController();
});
