import { customElement, property } from "lit/decorators.js";
import { html, LitElement } from "lit";
import styles from "./tooltip.styles.js";
import { Contourable } from "../../mixins/mixins.js";

/** A short floating message that names what an adjacent control does.
 *
 * The tooltip holds one run of text. It is always rendered as shown: revealing and dismissing it (hover, focus, delays, positioning
 * against its trigger) is the responsibility of whatever places it. It fades in while sliding toward its trigger, unless the user prefers reduced motion.
 *
 * Keep the label to a few words, and give the trigger its own accessible name as well, since a tooltip is unreachable to anyone who never hovers or focuses.
 *
 * @slot - The label. Pass in a short action phrase as plain text. Icons are still supported, but the design only specifies text.
 *
 * @figma https://www.figma.com/design/hvRmnZZOZrmTW0wf8hbrt5/The-Zebra-Design-System?node-id=5508-57&m=dev
 * @storybook https://design.zebra.com/web/storybook/?path=/docs/components-tooltip--docs
 */
@customElement("zeta-tooltip")
export class ZetaTooltip extends Contourable(LitElement) {
  /**
   * The edge the arrow sits on, which is the edge facing the trigger.
   *
   * - `bottom` (default): the bubble sits above its trigger.
   * - `top`: the bubble sits below its trigger.
   * - `left`: the bubble sits to the right of its trigger.
   * - `right`: the bubble sits to the left of its trigger.
   *
   * @defaultValue "bottom"
   */
  @property({ type: String, reflect: true }) point: "left" | "right" | "top" | "bottom" = "bottom";

  static styles = [super.styles ?? [], styles];

  constructor() {
    super();
    this.attachInternals().role = "tooltip";
  }

  protected render() {
    return html`
      <div class="container">
        <slot></slot>
        <svg class="point" xmlns="http://www.w3.org/2000/svg" width="8" height="4" viewBox="0 0 8 4" fill="none">
          <path d="${this.rounded ? "M3.29289 3.29289C3.68342 3.68342 4.31658 3.68342 4.70711 3.29289L8 0H0L3.29289 3.29289Z" : "M4 4L8 0H0L4 4Z"}" />
        </svg>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "zeta-tooltip": ZetaTooltip;
  }
}
