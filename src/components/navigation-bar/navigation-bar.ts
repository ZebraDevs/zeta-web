import { customElement, property } from "lit/decorators.js";
import { LitElement, html, nothing } from "lit";
import styles from "./navigation-bar.styles.js";

export * from "../grid-menu-item/grid-menu-item.js";
//TODO this needs to share a mixin with Pagination or similar (need selected attribute/part, onSelectedChange event)
/**
 * Navigation Bars (Bottom navigation) allow movement between primary destinations in an app.
 *
 * The bar is a container. It draws only a top border and no background, so it takes the colour of the surface behind it.
 * Destinations go in the default slot, or split across two groups with `spacer` and the `right` slot.
 * Use the `action` slot with `showActionSlot` for a call to action that is not a destination.
 *
 * @slot - A collection of 'zeta-grid-menu-item's to be displayed in the navigation bar.
 * @slot right - The second group of destinations, pushed to the end of the bar. Only rendered while `spacer` is set.
 * @slot action - A single call to action that is not a destination, such as a 'zeta-button'. Only rendered while `showActionSlot` is set.
 *
 * @part divider - The vertical rule drawn between groups. Only rendered while `spacer` and `showDivider` are set.
 * @part action - The wrapper around the `action` slot. Only rendered while `showActionSlot` is set.
 *
 * @figma https://www.figma.com/design/hvRmnZZOZrmTW0wf8hbrt5/The-Zebra-Design-System?node-id=3077-8391&m=dev
 * @storybook https://design.zebra.com/web/storybook/?path=/docs/components-navigation-bar--docs
 */
@customElement("zeta-navigation-bar")
export class ZetaNavigationBar extends LitElement {
  /**
   * Items keep their natural width and the groups sit against the ends of the bar.
   * When false, the item row fills the width and the items are spread evenly across it, still at their natural width.
   * @defaultValue false
   */
  @property({ type: Boolean, reflect: true }) shrinkItems: boolean = false;

  /**
   * Splits the destinations into two groups pushed to opposite ends of the bar.
   * Place the second group in the `right` slot. Intended for use with `shrinkItems`.
   * @defaultValue false
   */
  @property({ type: Boolean, reflect: true }) spacer: boolean = false;

  /**
   * Draws a vertical rule between the two groups. Only takes effect while `spacer` is set,
   * because without a split there is nothing to divide. A second rule separates the groups from the action
   * when `showActionSlot` is also set.
   * @defaultValue false
   */
  @property({ type: Boolean, reflect: true }) showDivider: boolean = false;

  /**
   * Reveals the `action` slot at the end of the bar, for a call to action that is not a destination.
   * @defaultValue false
   */
  @property({ type: Boolean, reflect: true }) showActionSlot: boolean = false;

  private renderDivider() {
    return html`<div class="divider-section"><div class="divider" part="divider"></div></div>`;
  }

  protected render() {
    const hasDividers = this.spacer && this.showDivider;
    return html`
      <div class="slot"><slot></slot></div>
      ${
        this.spacer
          ? html`
              ${hasDividers ? this.renderDivider() : nothing}
              <div class="right-slot"><slot name="right"></slot></div>
            `
          : nothing
      }
      ${
        this.showActionSlot
          ? html`
              ${hasDividers ? this.renderDivider() : nothing}
              <div class="action" part="action"><slot name="action"></slot></div>
            `
          : nothing
      }
    `;
  }

  static styles = [super.styles ?? [], styles];
}

declare global {
  interface HTMLElementTagNameMap {
    "zeta-navigation-bar": ZetaNavigationBar;
  }
}
