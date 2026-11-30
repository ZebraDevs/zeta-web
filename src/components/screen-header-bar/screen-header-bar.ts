import { html, LitElement, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { Contourable } from "../../mixins/contour.js";
import "../button/icon-button/icon-button.js";
import styles from "./screen-header-bar.styles.js";

/**
 * The bar at the top of a screen, carrying a back affordance, the screen's title and one action.
 *
 * Suits a screen with exactly one primary action. Use `zeta-top-appbar` when the screen needs more than one action.
 *
 * `rounded` (from `Contourable`) sets the contour of the back button, not the bar, and does not reach slotted content: set `shape` on the slotted button yourself.
 *
 * @slot - The trailing action, typically a `zeta-button`. Hugs its content; the bar is designed around a single action.
 * @part root - The bar container.
 * @part back-button - The leading back button.
 * @part title - The screen title heading.
 * @event {Event} back - Fired when the back button is clicked.
 *
 * @figma https://www.figma.com/design/hvRmnZZOZrmTW0wf8hbrt5/The-Zebra-Design-System?node-id=5712-3566
 * @storybook https://design.zebra.com/web/storybook/?path=/docs/components-screen-header-bar--docs
 */
@customElement("zeta-screen-header-bar")
export class ZetaScreenHeaderBar extends Contourable(LitElement) {
  /** The screen's name. Name the screen rather than the task in progress. Rendered as a heading. */
  @property({ type: String }) title = "";

  /**
   * Whether to show the back button. Leave on for any screen pushed on top of another; turn off for a root screen.
   *
   * @defaultValue `true`
   */
  @property({ type: Boolean, reflect: true }) showLeadingIcon = true;

  /** Accessible name of the back button. */
  @property({ type: String }) backLabel = "Back";

  static override shadowRootOptions: ShadowRootInit = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true
  };

  static styles = [super.styles ?? [], styles];

  private readonly _onBack = () => {
    this.dispatchEvent(new Event("back", { bubbles: true, composed: true }));
  };

  protected render() {
    return html`
      <header part="root">
        ${
          this.showLeadingIcon
            ? html`<zeta-icon-button
                part="back-button"
                flavor="custom"
                size="medium"
                shape=${this.rounded ? "rounded" : "sharp"}
                aria-label=${this.backLabel}
                @click=${this._onBack}
                >chevron_left</zeta-icon-button
              >`
            : nothing
        }
        <div class="heading"><h1 part="title">${this.title}</h1></div>
        <div class="action"><slot></slot></div>
      </header>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "zeta-screen-header-bar": ZetaScreenHeaderBar;
  }
}
