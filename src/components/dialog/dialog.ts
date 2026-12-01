/* eslint-disable @typescript-eslint/no-floating-promises */
import { customElement, property, queryAssignedElements } from "lit/decorators.js";
import { LitElement, html, nothing } from "lit";
import styles from "./dialog.styles.js";
import { ZetaButton } from "../button/button.js";
import type { ZetaIconName } from "@zebra-fed/zeta-icons";
import { Contourable, Popup } from "../../mixins/mixins.js";

export type DialogFlavor = "default" | "info" | "success" | "warning" | "error";

/*
 * TODO: dialog Autofocus.
 */
/** A popup dialog used to convey a message to the user.
 *
 * A reusable dialog or modal window with a customizable interface and functionality.
 *
 * A dialog should popup either in response to user action or to get the users attention.
 *
 * The dialog can be shown either as a modal or non-modal dialog. Modal is recommended for most uses.
 * To show the dialog, call `showModal()` or `show()` method:
 *
 * ```ts
 *   (document.querySelector("#dialog1") as ZetaDialog)?.showModal();
 * ```
 * When shown as a modal, clicking the background barrier will close the modal by default; this can be changed with the `closeOnBarrierClicked` property.
 *
 * When the confirm button is clicked, the dialog will close. To change this behavior, you can set the button's `type` attribute to `submit`.
 *
 * The footer shows up to three action buttons (`confirm`, `cancel` and `other`), or two free-form slots (`left-action` and `right-action`)
 * for content that does not fit the button presets. Set `showFooter` to false to remove the footer for a message with nothing to decide.
 *
 * @slot - Body of dialog; typically text.
 * @slot {zeta-button} confirm - Button used in footer. Must be of type zeta-button.
 * @slot {zeta-button} cancel - Button used in footer. Must be of type zeta-button.
 * @slot {zeta-button} other - Button used in footer. Must be of type zeta-button.
 * @slot left-action - Custom content at the start of the footer. When `left-action` or `right-action` is used, the `confirm`, `cancel` and `other` slots are not shown.
 * @slot right-action - Custom content at the end of the footer. When `left-action` or `right-action` is used, the `confirm`, `cancel` and `other` slots are not shown.
 *
 * @part dialog - Styles the whole dialog component
 * @part body - Styles the dialog body
 * @part footer - Styles the dialog footer
 * @part header - Styles the dialog header
 * @part header-icon - Styles the leading icon in the header
 *
 * @cssproperty --dialog-width - Width of the dialog, capped to the page width. Defaults to 480px.
 * @cssproperty --dialog-max-height - Max height of the dialog. Defaults to 80vh.
 * @cssproperty --dialog-title-font-size - Font size of the dialog title. Defaults to the `--title-large-font-size` token.
 * @cssproperty --dialog-title-line-height - Line height of the dialog title. Defaults to the `--title-large-line-height` token.
 *
 * @figma https://www.figma.com/design/hvRmnZZOZrmTW0wf8hbrt5/The-Zebra-Design-System?node-id=2526-316&m=dev
 * @storybook https://design.zebra.com/web/storybook/?path=/docs/components-dialog--docs
 */
@customElement("zeta-dialog")
export class ZetaDialog extends Contourable(Popup(LitElement)) {
  constructor() {
    super();
    this.addEventListener("submit", this.handleSubmit);
  }
  static override shadowRootOptions = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true
  };

  // In case of form in the dialog body, close and set returnValue to button value
  private handleSubmit = (e: SubmitEvent) => {
    const form = e.target as HTMLFormElement;
    const { submitter } = e;
    if (form.method !== "dialog" || !submitter) {
      return;
    }
    this.hide(submitter.getAttribute("value") ?? this.returnValue);
  };

  //Changes the icon based on the dialog flavor
  private getHeaderIconName(): "verified" | "warning" | "error" | "block" | "info" {
    switch (this.flavor) {
      case "info":
        return "info";
      case "success":
        return "verified";
      case "warning":
        return "warning";
      case "error":
        return "error";
      default:
        return "block";
    }
  }

  private _title: string = "";
  /** Title of the dialog. */
  @property({ type: String })
  get title() {
    return this._title;
  }

  set title(value: string) {
    this._title = value;
  }

  /**
   * @deprecated Whether header text should be centered.
   * Feature is deprecated.
   */
  @property({ type: Boolean, reflect: true }) centered: boolean = false;

  /** Whether the modal is initially open. */
  @property({ type: Boolean }) initialOpen: boolean = false;

  /** Whether to show a leading icon in the header. */
  @property({ type: Boolean }) showLeadingIcon: boolean = true;

  /** Icon to display in the header. Initial value is undefined. */
  @property({ type: String }) leadingIcon?: ZetaIconName = undefined;

  /** Whether to show the footer and its actions. When false, the footer is removed and the dialog hugs the header and body.
   *
   * Set `showfooter="false"` to hide the footer from markup.
   *
   * @defaultValue true
   */
  @property({
    type: Boolean,
    converter: { fromAttribute: (value: string | null) => value !== "false" }
  })
  showFooter: boolean = true;

  /**
   * What type of dialog box to show.
   * This will change the icon shown in the header. The icon colour is the same for every flavor.
   *
   * Possible values are:
   * - `default`: Shows block icon.
   * - `info`: Shows info icon.
   * - `success`: Shows verified icon.
   * - `warning`: Shows warning icon.
   * - `error`: Shows error icon.
   *
   * @type {DialogFlavor}
   * @defaultValue 'default'
   */
  @property({ type: String, reflect: true }) flavor: DialogFlavor = "default";

  /**
   * Colour of the confirm button.
   *
   * Possible values are:
   * - `primary`: Blue background.
   * - `positive`: Green background.
   * - `negative`: Red background.
   *
   * @type {"primary" | "positive" | "negative"}
   * @defaultValue 'primary'
   */
  @property({ type: String }) confirmButtonFlavor: "primary" | "positive" | "negative" = "primary";

  /**
   * Action button 1 (Confirm).
   * @internal
   */
  @queryAssignedElements({ slot: "confirm", flatten: true }) confirmBtn!: NodeList;

  /**
   * Action button 2 (Cancel).
   * @internal
   */
  @queryAssignedElements({ slot: "cancel", flatten: true }) cancelBtn!: NodeList;

  /**
   * Action button 3 (Learn more/Other).
   * @internal
   */
  @queryAssignedElements({ slot: "other", flatten: true }) otherBtn!: NodeList;

  // set props to buttons
  private handleActionButtonChange = () => {
    this.requestUpdate();
    let count = 0;
    if (this.confirmBtn[0] && this.confirmBtn[0] instanceof ZetaButton) {
      this.confirmBtn[0].flavor = this.confirmButtonFlavor;
      this.confirmBtn[0].shape = this.rounded ? "rounded" : "sharp";
      count++;
    }
    if (this.cancelBtn[0] && this.cancelBtn[0] instanceof ZetaButton) {
      this.cancelBtn[0].flavor = "outline-subtle";
      this.cancelBtn[0].shape = this.rounded ? "rounded" : "sharp";
      count++;
    }
    if (this.otherBtn[0] && this.otherBtn[0] instanceof ZetaButton) {
      this.otherBtn[0].flavor = "text";
      this.otherBtn[0].shape = this.rounded ? "rounded" : "sharp";
      count++;
    }
    return count;
  };

  /** Whether the footer uses the custom `left-action` / `right-action` slots instead of the button presets. */
  private get hasCustomActions() {
    return this.querySelector(":scope > [slot='left-action'], :scope > [slot='right-action']") !== null;
  }

  private renderFooter(count: number) {
    return html`
      <footer data-element-count=${this.hasCustomActions ? "custom" : count} part="footer">
        <slot @click=${() => this.hide("other")} @slotchange=${this.handleActionButtonChange} name="other"></slot>
        <div class="actions">
          <slot @click=${() => this.hide("cancel")} @slotchange=${this.handleActionButtonChange} name="cancel"></slot>
          <slot
            @click=${(e: Event) => {
              const btn = e.target as HTMLButtonElement;
              if (btn.type !== "submit") {
                this.hide("confirm");
              }
            }}
            @slotchange=${this.handleActionButtonChange}
            name="confirm"
          ></slot>
        </div>
        <div class="custom-actions">
          <slot @slotchange=${() => this.requestUpdate()} name="left-action"></slot>
        </div>
        <div class="custom-actions">
          <slot @slotchange=${() => this.requestUpdate()} name="right-action"></slot>
        </div>
      </footer>
    `;
  }

  protected render() {
    const count = this.handleActionButtonChange();

    return html`
      <dialog .returnValue=${this.returnValue} id=${this.id} ?open=${this.initialOpen} part="dialog">
        <header part="header">
          ${this.showLeadingIcon ? html`<zeta-icon part="header-icon" name=${this.leadingIcon ?? this.getHeaderIconName()}></zeta-icon>` : ""}
          <h1>${this._title}</h1>
          <zeta-icon @click=${() => this.hide("close")} name="close"></zeta-icon>
        </header>
        <div part="body"><slot></slot></div>
        ${this.showFooter ? this.renderFooter(count) : nothing}
      </dialog>
    `;
  }

  static styles = [styles, super.styles || []];
}

declare global {
  interface HTMLElementTagNameMap {
    "zeta-dialog": ZetaDialog;
  }
}
