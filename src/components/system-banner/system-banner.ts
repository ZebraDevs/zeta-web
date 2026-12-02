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
 * @slot - Text displayed as the title. Ignored when the `text` property is set.
 * @slot {zeta-icon} leadingIcon - Icon at leading side of text. Hidden by `hideLeadingIcon`.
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

  private renderLeadingIcon() {
    if (this.hideLeadingIcon) {
      return nothing;
    }

    return html`<div class="leading icon ${this.leading && this.leading.length > 0 ? "" : "none"}">
      <slot name="leadingIcon"></slot>
    </div>`;
  }

  private renderDescription() {
    if (this.hideDescription || !this.description) {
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
    return html`<div class="text" part="text">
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
      <slot name="trailingIcon"></slot>
    </div>`;

    return html`
      <div class="system-banner" part="root">
        <div>${this.align == "start" ? [leadingIcon, text] : nothing}</div>
        <div>${this.align != "start" ? [leadingIcon, text] : nothing}</div>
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
