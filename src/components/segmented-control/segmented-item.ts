import { html, LitElement, type PropertyValues } from "lit";
import { Contourable } from "../../mixins/contour.js";
import { ContourableThree } from "../../mixins/contourable-three.js";
import { customElement, property, state } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import styles from "./segmented.item.styles.js";

/**
 * Like a boolean attribute, but `rounded="false"` means false, so the deprecated `rounded` keeps working from markup and React 18.
 * @internal
 */
export const roundedConverter = {
  fromAttribute: (value: string | null) => value !== null && value !== "false",
  toAttribute: (value: boolean) => (value ? "" : null)
};

/**
 * One option inside a `zeta-segmented-control`. A segment can contain text, an icon (`zeta-icon`), or both.
 *
 * When placed in a `zeta-segmented-control`, the segment follows the control's `shape` and `flavor`, and is exposed as a `radio`.
 * Icon-only segments have no text, so give them an accessible name with `aria-label`.
 *
 * @slot - The content of the item. Text, a `zeta-icon`, or both.
 *
 * @cssproperty --segmented-control-active-background - Set by the parent `zeta-segmented-control`. Background of the active segment.
 *
 * @figma https://www.figma.com/design/hvRmnZZOZrmTW0wf8hbrt5/The-Zebra-Design-System?node-id=5723-1813&m=dev
 * @storybook https://design.zebra.com/web/storybook/?path=/docs/components-segmented-control--docs
 */
@customElement("zeta-segmented-item")
export class ZetaSegmentedItem extends ContourableThree(Contourable(LitElement)) {
  /**
   * Whether the item is active.
   *
   * Inside a `zeta-segmented-control` only one item is active at a time, and the control enforces this.
   */
  @property({ type: Boolean, reflect: true }) active = false;

  /**
   * Whether the item is rounded or sharp. Inside a `zeta-segmented-control` the item follows the control's shape.
   *
   * `false` (including the attribute value `rounded="false"`) is the same as `shape="sharp"`.
   *
   * @deprecated Use `shape` instead, which also supports `full`.
   */
  @property({ reflect: true, converter: roundedConverter }) override rounded = true;

  /** True when the content has both an icon and a label, which changes the horizontal padding. */
  @state() private hasIconAndLabel = false;

  private internals: ElementInternals;

  constructor() {
    super();
    this.internals = this.attachInternals();
  }

  connectedCallback(): void {
    super.connectedCallback?.();
    // A radio is only valid inside a radiogroup, which the parent control provides.
    this.internals.role = this.closest("zeta-segmented-control") ? "radio" : null;
  }

  protected willUpdate(changedProperties: PropertyValues): void {
    super.willUpdate?.(changedProperties);
    // `rounded` is deprecated in favour of `shape`, but must keep working.
    if (changedProperties.has("rounded")) {
      if (!this.rounded) {
        this.shape = "sharp";
      } else if (changedProperties.get("rounded") === false && this.shape === "sharp") {
        this.shape = "rounded";
      }
    }
    if (changedProperties.has("active")) {
      this.internals.ariaChecked = this.active ? "true" : "false";
    }
  }

  private handleSlotChange = (e: Event) => {
    const nodes = (e.target as HTMLSlotElement).assignedNodes({ flatten: true });
    const isIcon = (node: Node) => node instanceof Element && node.localName === "zeta-icon";
    const hasIcon = nodes.some(isIcon);
    const hasText = nodes.some(node => !isIcon(node) && (node.textContent ?? "").trim().length > 0);
    this.hasIconAndLabel = hasIcon && hasText;
  };

  render() {
    return html`<div class=${classMap({ "icon-and-label": this.hasIconAndLabel })}><slot @slotchange=${this.handleSlotChange}></slot></div>`;
  }

  static styles = [super.styles ?? [], styles];
}

declare global {
  interface HTMLElementTagNameMap {
    "zeta-segmented-item": ZetaSegmentedItem;
  }
}
