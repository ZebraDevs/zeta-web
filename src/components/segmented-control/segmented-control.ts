import { html, LitElement, type PropertyValues } from "lit";
import { Contourable } from "../../mixins/contour.js";
import { ContourableThree } from "../../mixins/contourable-three.js";
import type { SegmentedControlFlavor } from "../../mixins/flavor.js";
import { customElement, property, query, queryAssignedElements, state } from "lit/decorators.js";
import styles from "./segmented-control.styles.js";
import { roundedConverter, ZetaSegmentedItem } from "./segmented-item.js";
import { styleMap } from "lit/directives/style-map.js";

/** Duration (ms) of the indicator movement. Must match the transition in the styles. */
const animationDuration = 150;

/**
 * A segmented control is a linear set of two or more segments, each of which functions as a mutually exclusive button.
 * Like buttons, segments can contain text or images. Segmented controls are often used to display different views.
 *
 * The control is exposed to assistive technology as a `radiogroup`, and each `zeta-segmented-item` as a `radio`.
 * Give the control an accessible name with `aria-label` or `aria-labelledby`, and give icon-only items an `aria-label`.
 *
 * Keyboard: the active segment is the only tab stop. Arrow keys move between (and select) segments, `Home` / `End` select the
 * first / last, and `Space` / `Enter` select the focused segment.
 *
 * To listen for changes, add a `change` event listener to the `zeta-segmented-control` element.
 * (A `click` listener also works, but fires for clicks on already selected segments.)
 *
 * To set the active segment, set the `active` attribute on the `zeta-segmented-item` element. Exactly one segment is active at a time;
 * if none is marked active the first segment is used, and if several are, the last one wins.
 *
 * @slot {zeta-segmented-item[]} - The content of the segmented control. Should be a collection of `zeta-segmented-item` elements.
 *
 * @event change - Fired when the user selects a different segment. Does not fire for programmatic changes.
 *
 * @cssproperty --segmented-control-background - Overrides the background of the track. Defaults to `--interactive-neutral-background-pressed` (`--interactive-neutral-background-default` for the `inverse` flavor).
 * @cssproperty --segmented-control-active-background - Overrides the background of the active segment. Defaults to `--interactive-neutral-background-focused` (`--interactive-inverse-background-focused` for the `inverse` flavor).
 *
 * @figma https://www.figma.com/design/hvRmnZZOZrmTW0wf8hbrt5/The-Zebra-Design-System?node-id=5757-774&m=dev
 * @storybook https://design.zebra.com/web/storybook/?path=/docs/components-segmented-control--docs
 */
@customElement("zeta-segmented-control")
export class ZetaSegmentedControl extends ContourableThree(Contourable(LitElement)) {
  /**
   * The visual flavor of the control.
   *
   * - `default`: Lighter emphasis. The active segment is a lighter surface on a darker grey track.
   * - `inverse`: Stronger emphasis. The active segment is a dark surface on a lighter track with a border.
   *
   * @type {SegmentedControlFlavor}
   * @defaultValue "default"
   */
  @property({ type: String, reflect: true }) flavor: SegmentedControlFlavor = "default";

  /**
   * Whether the control is rounded or sharp.
   *
   * `false` (including the attribute value `rounded="false"`) is the same as `shape="sharp"`.
   *
   * @deprecated Use `shape` instead, which also supports `full`.
   */
  @property({ reflect: true, converter: roundedConverter }) override rounded = true;

  @queryAssignedElements() items!: NodeListOf<ZetaSegmentedItem>;

  @state() activeItem?: ZetaSegmentedItem;
  @state() initComplete = false;
  @query(".indicator") indicator!: HTMLDivElement;

  private internals: ElementInternals;

  constructor() {
    super();
    this.internals = this.attachInternals();
    this.internals.role = "radiogroup";
    this.addEventListener("click", this.handleClick);
    this.addEventListener("keydown", this.handleKeydown);
  }

  /** The `zeta-segmented-item` elements in the slot, ignoring anything else. */
  private get segments(): ZetaSegmentedItem[] {
    return Array.from(this.items ?? []).filter((item): item is ZetaSegmentedItem => item instanceof ZetaSegmentedItem);
  }

  private findSegmentedItem(element: HTMLElement | null): ZetaSegmentedItem | null {
    if (element instanceof ZetaSegmentedItem) {
      return this.segments.includes(element) ? element : null;
    }
    if (element?.parentElement) {
      return this.findSegmentedItem(element.parentElement);
    }
    return null;
  }

  private handleClick = (e: Event) => {
    const item = this.findSegmentedItem(e.target as HTMLElement);
    if (item) this.select(item);
  };

  private handleKeydown = (e: KeyboardEvent) => {
    const current = this.findSegmentedItem(e.target as HTMLElement);
    if (!current || e.altKey || e.ctrlKey || e.metaKey) return;

    const segments = this.segments;
    const index = segments.indexOf(current);
    const rtl = getComputedStyle(this).direction === "rtl";
    const forward = rtl ? "ArrowLeft" : "ArrowRight";
    const backward = rtl ? "ArrowRight" : "ArrowLeft";

    let next: ZetaSegmentedItem;
    switch (e.key) {
      case forward:
      case "ArrowDown":
        next = segments[(index + 1) % segments.length];
        break;
      case backward:
      case "ArrowUp":
        next = segments[(index - 1 + segments.length) % segments.length];
        break;
      case "Home":
        next = segments[0];
        break;
      case "End":
        next = segments[segments.length - 1];
        break;
      case " ":
      case "Enter":
        next = current;
        break;
      default:
        return;
    }

    e.preventDefault();
    this.select(next);
    next.focus();
  };

  /**
   * Makes `item` the active segment as a result of user interaction.
   *
   * The indicator moves immediately, and the item's own `active` state follows once the movement has finished.
   */
  private select(item: ZetaSegmentedItem) {
    if (item === this.activeItem) return;

    this.activeItem = item;
    this.segments.forEach(segment => {
      segment.tabIndex = segment === item ? 0 : -1;
      if (segment !== item) segment.active = false;
    });

    void new Promise(resolve => setTimeout(resolve, animationDuration)).then(() => {
      // Ignore if another segment has been selected in the meantime, otherwise two segments could end up active.
      if (this.activeItem === item) item.active = true;
    });

    this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
  }

  /** Ensures exactly one segment is active, and that only that segment is a tab stop. */
  private syncSelection() {
    const segments = this.segments;
    const active =
      [...segments].reverse().find(segment => segment.active) ?? (this.activeItem && segments.includes(this.activeItem) ? this.activeItem : segments[0]);

    segments.forEach(segment => {
      segment.active = segment === active;
      segment.tabIndex = segment === active ? 0 : -1;
    });
    this.syncShape();
    this.activeItem = active;
  }

  /** Segments follow the shape of the control. */
  private syncShape() {
    this.segments.forEach(segment => {
      segment.shape = this.shape;
    });
  }

  private handleSlotChange = () => {
    this.syncSelection();
  };

  protected willUpdate(changedProperties: PropertyValues): void {
    super.willUpdate(changedProperties);
    // `rounded` is deprecated in favour of `shape`, but must keep working.
    if (changedProperties.has("rounded")) {
      if (!this.rounded) {
        this.shape = "sharp";
      } else if (changedProperties.get("rounded") === false && this.shape === "sharp") {
        this.shape = "rounded";
      }
    }
  }

  protected firstUpdated(_changedProperties: PropertyValues): void {
    this.syncSelection();
    void new Promise(resolve => setTimeout(resolve, animationDuration)).then(() => {
      this.initComplete = true;
    });
  }

  protected updated(changedProperties: PropertyValues): void {
    super.updated(changedProperties);
    if (changedProperties.has("shape")) this.syncShape();
  }

  render() {
    return html`<div>
      <div
        class="indicator contourable-target"
        style=${styleMap({
          visibility: this.initComplete ? "visible" : "hidden",
          width: `${this.activeItem?.offsetWidth}px`,
          transform: `translate(${this.activeItem?.offsetLeft ?? 0}px, ${this.activeItem?.offsetTop ?? 0}px)`,
          height: `${this.activeItem?.offsetHeight}px`
        })}
      ></div>
      <slot id="content-slot" @slotchange=${this.handleSlotChange}></slot>
    </div> `;
  }

  static styles = [super.styles ?? [], styles];
}

declare global {
  interface HTMLElementTagNameMap {
    "zeta-segmented-control": ZetaSegmentedControl;
  }
}
