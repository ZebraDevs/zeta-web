import { css } from "lit";
export default css`
  :host {
    --_dialog-width: var(--dialog-width, 480px);
    --_dialog-max-height: var(--dialog-max-height, 80vh);
    --_dialog-title-font-size: var(--dialog-title-font-size, var(--title-large-font-size));
    --_dialog-title-line-height: var(--dialog-title-line-height, var(--title-large-line-height));
    --_dialog-radius: var(--radius-none);
    --_dialog-padding: var(--space-md);
    --_dialog-gap: var(--space-sm);
  }

  :host([rounded]) {
    --_dialog-radius: var(--radius-element-md);
  }

  dialog {
    flex-direction: column;
    width: var(--_dialog-width);
    min-width: 0;
    /* The width follows the page width, up to the dialog width. */
    max-width: calc(100vw - 2 * var(--space-md));
    max-height: var(--_dialog-max-height);
    overflow: auto;
    box-sizing: border-box;

    padding: var(--_dialog-padding);

    background-color: var(--surface-dialog);
    color: var(--foreground-primary);
    border: var(--stroke-thin) solid var(--border-default);
  }

  /* Needs to beat the contourable mixin's ":host > *" rule. */
  :host dialog {
    border-radius: var(--_dialog-radius);
  }

  dialog[open] {
    display: flex;
  }

  header {
    display: flex;
    padding: var(--_dialog-padding);
    gap: var(--_dialog-gap);
    align-items: center;
    align-self: stretch;
    flex-shrink: 0;
  }

  header h1 {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    width: 100%;
    display: block;
  }

  :host([centered]) header {
    align-items: center;
  }

  footer {
    display: flex;
    flex-shrink: 0;
    padding: var(--_dialog-padding);
    gap: var(--_dialog-gap);
    justify-content: space-between;
    overflow: auto;

    ::slotted(:not(zeta-button):is([slot="other"], [slot="cancel"], [slot="confirm"])) {
      display: none;
    }

    ::slotted(zeta-button:is([slot="other"], [slot="cancel"], [slot="confirm"])) {
      width: 100%;
    }

    .actions {
      display: flex;
      gap: var(--_dialog-gap);
      width: 100%;
    }

    .custom-actions {
      display: none;
      gap: var(--_dialog-gap);
      align-items: center;
    }
  }

  footer[data-element-count="3"] {
    justify-content: space-between;
  }

  footer[data-element-count="2"],
  footer[data-element-count="1"] {
    justify-content: flex-end;
  }

  footer[data-element-count="3"] .actions,
  footer[data-element-count="3"] ::slotted([slot="other"]) {
    width: fit-content;
  }

  /* Custom footer: two free-form slots, pushed to opposite ends. The preset button slots are not shown. */
  footer[data-element-count="custom"] {
    justify-content: space-between;
    align-items: center;

    .actions,
    ::slotted([slot="other"]) {
      display: none;
    }

    .custom-actions {
      display: flex;
    }
  }

  h1 {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
    flex: 1 0 0;
    font: var(--title-large);
    font-size: var(--_dialog-title-font-size);
    line-height: var(--_dialog-title-line-height);
    margin: 0;
    padding: 0;
  }

  div[part="body"] {
    display: flex;
    padding: var(--space-md) var(--space-md) var(--space-section) var(--space-md);
    flex: 1;
    overflow: auto;
    font: var(--body-medium);
    min-height: 1.5rem;
  }

  /* Flavor changes which glyph is shown in the header, never its colour. */
  [part="header-icon"],
  zeta-icon[name="close"] {
    --icon-color: var(--foreground-primary);
  }

  zeta-icon {
    --icon-size: var(--control-icon-md);
  }

  zeta-icon[name="close"] {
    cursor: pointer;
  }
`;
