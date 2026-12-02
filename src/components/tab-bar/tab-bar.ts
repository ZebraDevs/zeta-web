import { LitElement, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import styles from "./tab-bar.styles.js";
import type { TabBarFlavor } from "../../mixins/flavor.js";
import type { ZetaTabItem } from "./tab-item/tab-item.js";

export * from "./tab-item/tab-item.js";

/** Tabs are used to show different views or sections of content within the same context.
 *
 * A bar used to display a collection of zeta-tab-items. Exactly one tab should be selected at all times; the bar does not enforce this.
 *
 * The bar is exposed to assistive technology as a `tablist`, and the arrow, Home and End keys move focus between the enabled tabs.
 *
 * @cssproperty --tab-bar-background-color - The background color of the tab-bar. Defaults to `--surface-section`.
 * @cssproperty --tab-bar-background - Legacy alias of `--tab-bar-background-color`.
 * @slot - The tab items displayed in the header. Should be a list of zeta-tab-item.
 *
 * @figma https://www.figma.com/design/hvRmnZZOZrmTW0wf8hbrt5/The-Zebra-Design-System?node-id=3640-2127&m=dev
 * @storybook https://design.zebra.com/web/storybook/?path=/docs/components-tab-bar--docs
 */
@customElement("zeta-tab-bar")
export class ZetaTabBar extends LitElement {
  /**
   * How the tabs are sized across the bar.
   *
   * Values:
   * * full-width - tabs divide the row evenly. Use where the bar owns the full width of its container.
   * * condensed - tabs take only the width they need. Use where the bar shares a row with other content.
   *
   * When unset the bar keeps its original layout: a full width surface with tabs hugging the start of the row.
   */
  @property({ type: String, reflect: true }) flavor?: TabBarFlavor;

  private readonly internals: ElementInternals = this.attachInternals();

  override connectedCallback(): void {
    super.connectedCallback?.();
    this.internals.role = "tablist";
    this.internals.ariaOrientation = "horizontal";
  }

  private get tabs(): ZetaTabItem[] {
    return [...this.querySelectorAll<ZetaTabItem>("zeta-tab-item")].filter(tab => !tab.disabled);
  }

  /** Moves focus between the enabled tabs with the arrow, Home and End keys. */
  private readonly handleKeydown = (event: KeyboardEvent) => {
    const tabs = this.tabs;
    const current = tabs.findIndex(tab => event.composedPath().includes(tab));
    if (current < 0) return;

    const rtl = getComputedStyle(this).direction === "rtl";
    let next: number;
    switch (event.key) {
      case "ArrowRight":
        next = current + (rtl ? -1 : 1);
        break;
      case "ArrowLeft":
        next = current + (rtl ? 1 : -1);
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = tabs.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    tabs[(next + tabs.length) % tabs.length].focus();
  };

  protected override render() {
    return html` <slot @keydown=${this.handleKeydown}></slot> `;
  }

  static styles = [super.styles ?? [], styles];
}

declare global {
  interface HTMLElementTagNameMap {
    "zeta-tab-bar": ZetaTabBar;
  }
}
