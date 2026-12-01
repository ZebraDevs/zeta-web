import { customElement, property } from "lit/decorators.js";
import styles from "./dropdown-menu-item.styles.js";
import { html, LitElement } from "lit";
import { Contourable, Interactive, Size } from "../../../mixins/mixins.js";
import "../../icon/icon.js";

/** Zeta Dropdown Menu Item is a component that represents an item in a dropdown menu.
 *
 * @slot - Content of menu item; typically text.
 * @slot  {zeta-icon} icon - A `zeta-icon` element shown on leading side of item. Only shown if `type` is `default`.
 * @slot  {zeta-icon} trailing - An optional `zeta-icon` shown on the trailing edge of the item, e.g. a submenu arrow or an external link mark.
 * @figma https://www.figma.com/design/hvRmnZZOZrmTW0wf8hbrt5/The-Zebra-Design-System?node-id=2402-6508
 * @storybook https://design.zebra.com/web/storybook/?path=/docs/components-dropdown--docs
 */
@customElement("zeta-dropdown-menu-item")
export class ZetaDropdownMenuItem extends Contourable(Size(Interactive(LitElement))) {
  /**
   * Whether the item's option is currently chosen. Shows a light brand tint behind the item.
   * Keyboard focus is drawn as a separate ring, so a selected item can also show focus.
   */
  @property({ type: Boolean, reflect: true }) selected: boolean = false;

  key(e: KeyboardEvent, type: "down" | "up") {
    if (type === "up") {
      if (e.key === " ") {
        this.click();
      }
    }
  }

  protected render() {
    return html`<div
      class="droppable-item"
      tabindex=${0}
      @keydown=${(e: KeyboardEvent) => this.key(e, "down")}
      @keyup=${(e: KeyboardEvent) => this.key(e, "up")}
    >
      <slot name="icon"></slot>
      <span class="label"><slot></slot></span>
      <slot name="trailing"></slot>
    </div>`;
  }

  static styles = [styles, super.styles || []];
}

declare global {
  interface HTMLElementTagNameMap {
    "zeta-dropdown-menu-item": ZetaDropdownMenuItem;
  }
}
