import { html, LitElement, nothing } from "lit";
import styles from "./top-appbar.styles.js";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";

/**
 * Arrangement of the appbar. Each value brings its own leading control, title treatment and slots,
 * so changing `type` replaces the bar's contents rather than repositioning them.
 */
export type TopAppbarType = "default" | "centered" | "contextual" | "contextual-alt" | "search" | "extended";

/** Corner treatment of the appbar itself. The controls inside keep their own shape. */
export type TopAppbarShape = "sharp" | "rounded";

/** Top app bars provide content and actions related to the current screen.
 *
 * Use `type` to choose the arrangement. The leading control, trailing actions and title are supplied through slots,
 * and each one needs an accessible name where it is placed, because the appbar draws only glyphs.
 *
 * @slot - The page title on `default`, `centered` and `extended`. The selection count on `contextual` and `contextual-alt`. The search field on `search`.
 * @slot leading - The leading control, such as a menu, close or back icon button.
 * @slot trailing - The trailing actions on `default` and `extended`, or the single control on `centered`.
 *
 * @figma https://www.figma.com/design/hvRmnZZOZrmTW0wf8hbrt5/The-Zebra-Design-System?node-id=3116-1217&m=dev
 * @storybook https://design.zebra.com/web/storybook/?path=/docs/components-top-appbar--docs
 */
@customElement("zeta-top-appbar")
export class ZetaTopAppbar extends LitElement {
  /**
   * Arrangement of the appbar.
   *
   * - `"default"` - A title row with a few trailing actions. Carries an avatar beside the title.
   * - `"centered"` - A centered title with one trailing control.
   * - `"contextual"` - A selection toolbar with a fixed selection count and contextual actions.
   * - `"contextual-alt"` - A selection toolbar where the selection count is a button.
   * - `"search"` - A full width search field after the back control. Omit the title and trailing actions.
   * - `"extended"` - A taller bar with the title on its own row below the controls.
   *
   * @defaultValue "default"
   */
  @property({ type: String, reflect: true }) type?: TopAppbarType;

  /**
   * Corner treatment of the bar itself.
   *
   * - `"sharp"` - Square corners. Use where the bar meets the screen edges.
   * - `"rounded"` - Rounded corners. Use where the bar sits inside a padded surface.
   *
   * @defaultValue "sharp"
   */
  @property({ type: String, reflect: true }) shape: TopAppbarShape = "sharp";

  /**
   * Centers the content of the title.
   *
   * @deprecated Use `type="centered"` instead. Ignored when `type` is set.
   */
  @property({ type: Boolean, reflect: true }) centered = false;

  /**
   * Places the title below the main appbar.
   *
   * @deprecated Use `type="extended"` instead. Ignored when `type` is set.
   */
  @property({ type: Boolean, reflect: true }) extended = false;

  /** The arrangement in effect, resolving the deprecated `centered` and `extended` flags when `type` is not set. */
  private get arrangement(): TopAppbarType {
    if (this.type) return this.type;
    if (this.extended) return "extended";
    if (this.centered) return "centered";
    return "default";
  }

  getTitle() {
    // Selection counts are the only report of how many items are held, so announce changes to them.
    const isSelection = this.arrangement === "contextual" || this.arrangement === "contextual-alt";

    return html` <div class="title" aria-live=${isSelection ? "polite" : nothing}>
      <slot id="content-slot"></slot>
    </div>`;
  }

  protected render() {
    const arrangement = this.arrangement;

    return html`
      <header class=${classMap({ [arrangement]: true })}>
        <div class="body">
          <slot id="leading-slot" name="leading"></slot>
          ${arrangement !== "extended" ? this.getTitle() : nothing}
          <slot id="trailing-slot" name="trailing"></slot>
        </div>
        ${arrangement === "extended" ? this.getTitle() : nothing}
      </header>
    `;
  }

  static styles = [super.styles ?? [], styles];
}

declare global {
  interface HTMLElementTagNameMap {
    "zeta-top-appbar": ZetaTopAppbar;
  }
}
