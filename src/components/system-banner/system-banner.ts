import { html, LitElement, nothing } from "lit";
import { customElement, property, queryAssignedElements } from "lit/decorators.js";
import { msg } from "@lit/localize";
import styles from "./system-banner.styles.js";
import { Contourable } from "../../mixins/mixins.js";
import { ZetaCloseEvent } from "../../events.js";
import "../../components/icon/icon.js";

/** A banner displays an important, succinct message, and provides action for users to address. It draws the attention to the message by displaying it at the top in various colors.
 *
 * The banner spans the width of its container and grows taller to fit its title, description and actions. It does not announce itself, so send the message to assistive technology when it appears.
 *
 * Use `layout` to choose between the mobile and desktop designs. On desktop the banner has a single-line form (title and actions share a row) and a multiline form (a description sits under the title, with the actions beneath); the form follows whether a description is shown.
 *
 * @slot - Text displayed as the title. Ignored when the `text` property is set.
 * @slot {zeta-icon} leadingIcon - Icon at leading side of text. Hidden by `hideLeadingIcon`. On the desktop layout it falls back to an icon that follows `status`.
 * @slot {zeta-icon} trailingIcon - Icon at trailing end of component.
 * @slot actions - Controls the message needs, such as a button. Hidden by `hideActions`.
 *
 * @part root - The banner surface.
 * @part text - The title, description and actions column.
 * @part description - The supporting text under the title.
 * @part actions - The row holding the actions slot.
 * @part dismiss - The dismiss button. Rendered when `dismissible` is set.
 *
 * @cssproperty --system-banner-background-color - Background color of the banner. Defaults to the background of the current `status`.
 * @cssproperty --system-banner-foreground-color - Color of the title and description.
 *
 * @event {CustomEvent<ZetaCloseEventDetail>} close - Fired when the dismiss button is pressed. The banner is not removed, so hide it in the handler if needed.
 *
 * @figma https://www.figma.com/design/hvRmnZZOZrmTW0wf8hbrt5/The-Zebra-Design-System?node-id=5350-6261&m=dev
 * @storybook https://design.zebra.com/web/storybook/?path=/docs/components-system-banner--docs
 */
@customElement("zeta-system-banner")
export class ZetaSystemBanner extends Contourable(LitElement) {
  /**
   * Type of banner.
   *
   * Possible values are:
   * - `default`: Success feedback background. The name is historical: use it for completion, not as a neutral surface.
   * - `positive`: Success feedback background, the same as `default`.
   * - `info`: Info feedback background. Use it for neutral news that asks nothing of the reader.
   * - `warning`: Warning feedback background. Use it for a problem the reader can still act on.
   * - `negative`: Error feedback background. Use it for a failure that needs attention.
   *
   * @defaultValue "default"
   */
  @property({ type: String, reflect: true }) status: "default" | "positive" | "info" | "warning" | "negative" = "default";

  /**
   * Design of the banner.
   *
   * Possible values are:
   * - `mobile`: 8px padding, a 40px glyph and dismiss control, and a large title.
   * - `desktop`: 16px padding, a 36px glyph and dismiss control, a medium title and a status icon that follows `status` when no icon is slotted.
   *
   * @defaultValue "mobile"
   */
  @property({ type: String, reflect: true }) layout: "mobile" | "desktop" = "mobile";

  /** Alignment of banner.*/
  @property({ type: String, reflect: true }) align: "start" | "center" = "start";

  /**
   * Title displayed on the banner.
   *
   * Can also be slotted with default (unnamed) slot.
   * If both are present, text prop will be displayed and slot will not
   */
  @property({ type: String }) text?: string;

  /**
   * Supporting text displayed under the title. Hidden by `hideDescription`.
   */
  @property({ type: String }) description?: string;

  /**
   * Hides the leading icon slot, even when an icon is slotted.
   *
   * @defaultValue false
   */
  @property({ type: Boolean }) hideLeadingIcon: boolean = false;

  /**
   * Hides the description, even when one is set.
   *
   * @defaultValue false
   */
  @property({ type: Boolean }) hideDescription: boolean = false;

  /**
   * Hides the actions row, even when actions are slotted. Use it for a message that only informs.
   *
   * @defaultValue false
   */
  @property({ type: Boolean }) hideActions: boolean = false;

  /**
   * Whether the banner shows a dismiss button.
   *
   * Pressing it fires the `close` event. The component does not remove the banner, because what happens next is up to the product.
   * Leave it off for `negative` banners that must stay until the problem clears.
   *
   * @defaultValue false
   */
  @property({ type: Boolean }) dismissible: boolean = false;

  /**
   * @internal
   */
  @queryAssignedElements({ slot: "leadingIcon", flatten: true }) leading?: Array<Node>;

  /**
   * @internal
   */
  @queryAssignedElements({ slot: "trailingIcon", flatten: true }) trailing?: Array<Node>;

  /**
   * @internal
   */
  @queryAssignedElements({ slot: "actions", flatten: true }) actionNodes?: Array<Node>;

  static styles = [super.styles || [], styles];

  private handleDismiss = () => {
    this.dispatchEvent(new ZetaCloseEvent().toEvent());
  };

  private handleSlotChange = () => {
    this.requestUpdate();
  };

  /** The icon shown on the desktop layout when none is slotted. It follows `status`. */
  private get statusIcon() {
    const icons = { default: "check_circle", positive: "check_circle", info: "info", warning: "warning", negative: "error" };
    return icons[this.status];
  }

  /** Whether the description is shown. On the desktop layout this decides between the single-line and multiline forms. */
  private get showsDescription() {
    return !this.hideDescription && !!this.description;
  }

  private renderLeadingIcon() {
    if (this.hideLeadingIcon) {
      return nothing;
    }

    const fallback = this.layout === "desktop" ? html`<zeta-icon>${this.statusIcon}</zeta-icon>` : nothing;
    const hasIcon = fallback !== nothing || (this.leading && this.leading.length > 0);

    return html`<div class="leading icon ${hasIcon ? "" : "none"}">
      <slot name="leadingIcon" @slotchange=${this.handleSlotChange}>${fallback}</slot>
    </div>`;
  }

  private renderDescription() {
    if (!this.showsDescription) {
      return nothing;
    }

    return html`<div class="description" part="description">${this.description}</div>`;
  }

  private renderActions() {
    if (this.hideActions) {
      return nothing;
    }

    const hasActions = this.actionNodes && this.actionNodes.length > 0;
    return html`<div class="actions ${hasActions ? "" : "none"}" part="actions">
      <slot name="actions" @slotchange=${this.handleSlotChange}></slot>
    </div>`;
  }

  private renderText() {
    return html`<div class="text ${this.showsDescription ? "multiline" : ""}" part="text">
      <div class="title">${this.text ?? html`<slot></slot>`}</div>
      ${this.renderDescription()} ${this.renderActions()}
    </div>`;
  }

  private renderDismiss() {
    if (!this.dismissible) {
      return nothing;
    }

    return html`<button class="dismiss" part="dismiss" type="button" aria-label=${msg("Dismiss")} @click=${this.handleDismiss}>
      <zeta-icon class="dismiss-icon">close</zeta-icon>
    </button>`;
  }

  protected render() {
    const leadingIcon = this.renderLeadingIcon();
    const text = this.renderText();
    const trailingIcon = html`<div class="trailing ${this.trailing && this.trailing.length > 0 ? "" : "none"}">
      <slot name="trailingIcon" @slotchange=${this.handleSlotChange}></slot>
    </div>`;

    return html`
      <div class="system-banner" part="root">
        <div class="main">${leadingIcon} ${text}</div>
        ${trailingIcon} ${this.renderDismiss()}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "zeta-system-banner": ZetaSystemBanner;
  }
}
