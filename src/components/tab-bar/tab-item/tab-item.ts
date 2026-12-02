import { html, LitElement, nothing, type PropertyValues } from "lit";
import { customElement, property } from "lit/decorators.js";
import styles from "./tab-item.styles.js";
import { Contourable, Interactive } from "../../../mixins/mixins.js";
import "../../badges/indicators/indicators.js";

/** Tabs are used to show different views or sections of content within the same context.
 *
 * A tab item to be used in a zeta-tab-bar. Each tab carries its own state, icon and badge.
 *
 * The tab is exposed to assistive technology as a `tab`, with `aria-selected` following `selected`/`active` and `aria-disabled` following `disabled`.
 * Pressing Enter or Space on a focused tab clicks it, as with a native button.
 *
 * @slot - The label of the tab. A `zeta-icon` may be placed before the label to show an icon.
 *
 * @figma https://www.figma.com/design/hvRmnZZOZrmTW0wf8hbrt5/The-Zebra-Design-System?node-id=3635-1151&m=dev
 * @storybook https://design.zebra.com/web/storybook/?path=/docs/components-tab-bar--docs
 */
@customElement("zeta-tab-item")
export class ZetaTabItem extends Contourable(Interactive(LitElement)) {
  /**
   * Whether this tab is the one currently selected. Shows the underline and darkens the label.
   *
   * Same as `selected`, which is the preferred name.
   */
  @property({ type: Boolean, reflect: true }) active: boolean = false;

  /** Whether this tab is the one currently selected. Shows the underline and darkens the label. */
  @property({ type: Boolean, reflect: true }) selected: boolean = false;

  /**
   * Whether to show a notification dot on the tab.
   *
   * The dot has no text, so where it stands for a count or an alert, make that available to assistive technology some other way.
   */
  @property({ type: Boolean, reflect: true }) badge: boolean = false;

  private readonly internals: ElementInternals = this.attachInternals();

  override connectedCallback(): void {
    super.connectedCallback?.();
    this.internals.role = "tab";
    // The `tabIndex` property from `Interactive` is not reflected, so make the tab itself focusable.
    if (!this.hasAttribute("tabindex")) this.setAttribute("tabindex", this.disabled ? "-1" : "0");
    this.addEventListener("keydown", this.handleKeydown);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback?.();
    this.removeEventListener("keydown", this.handleKeydown);
  }

  /** Activates the tab with Enter or Space, like a native button. */
  private readonly handleKeydown = (event: KeyboardEvent) => {
    if (event.target !== this || this.disabled) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      this.click();
    }
  };

  protected override updated(changedProperties: PropertyValues): void {
    super.updated(changedProperties);
    if (changedProperties.has("active") || changedProperties.has("selected")) {
      this.internals.ariaSelected = String(this.active || this.selected);
    }
    if (changedProperties.has("disabled")) {
      this.internals.ariaDisabled = String(this.disabled);
      // Disabled tabs leave the tab order.
      this.setAttribute("tabindex", this.disabled ? "-1" : "0");
    }
  }

  protected override render() {
    // TODO: dropdown variant
    return html`<slot></slot>${this.badge ? html`<zeta-notification-indicator size="small"></zeta-notification-indicator>` : nothing}`;
  }

  static styles = [super.styles ?? [], styles];
}

declare global {
  interface HTMLElementTagNameMap {
    "zeta-tab-item": ZetaTabItem;
  }
}
