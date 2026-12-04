import { css } from "lit";

export default css`
  /*
   * Every status is a strong feedback fill with white text, so the banner looks the same on any page. Pinning
   * color-scheme to light keeps the light-dark() feedback tokens on their light values, where white text passes contrast.
   *
   * The mobile layout is the default. The desktop layout swaps the private variables below, so the element rules
   * further down are written once and consume them.
   */
  :host {
    display: block;
    color-scheme: light;
    --_system-banner-background-color: var(--feedback-success-background-strong);
    --_system-banner-foreground-color: var(--foreground-on-strong);
    --_system-banner-icon-color: var(--foreground-on-strong);

    /* Mobile layout */
    --_system-banner-padding: var(--space-sm);
    --_system-banner-gap: var(--space-2xs);
    --_system-banner-glyph-box: var(--control-target-min);
    --_system-banner-glyph-size: var(--control-icon-md);
    --_system-banner-dismiss-box: var(--control-md);
    --_system-banner-dismiss-glyph-size: var(--control-icon-md);
    --_system-banner-title-font: var(--label-large);
    --_system-banner-text-padding: var(--space-sm);
    --_system-banner-description-padding: var(--space-sm);
    --_system-banner-actions-padding: var(--space-2xs);
    --_system-banner-actions-gap: var(--space-sm);
  }

  :host([layout="desktop"]) {
    --_system-banner-padding: var(--space-lg);
    --_system-banner-gap: var(--space-sm);
    --_system-banner-glyph-box: var(--control-sm);
    --_system-banner-dismiss-box: var(--control-sm);
    --_system-banner-dismiss-glyph-size: var(--control-icon-sm);
    --_system-banner-title-font: var(--label-medium);
    --_system-banner-description-padding: var(--space-2xs);
    --_system-banner-actions-padding: var(--space-none);
    --_system-banner-actions-gap: var(--space-lg);
  }

  :host([status="info"]) {
    --_system-banner-background-color: var(--feedback-info-background-strong);
  }

  :host([status="warning"]) {
    --_system-banner-background-color: var(--feedback-warning-background-strong);
  }

  :host([status="negative"]) {
    --_system-banner-background-color: var(--feedback-error-background-strong);
  }

  .system-banner {
    box-sizing: border-box;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: var(--_system-banner-gap);
    min-block-size: var(--space-2xl);
    padding: var(--_system-banner-padding);
    color: var(--system-banner-foreground-color, var(--_system-banner-foreground-color));
    background: var(--system-banner-background-color, var(--_system-banner-background-color));
    --icon-color: var(--_system-banner-icon-color);
    white-space: normal;
    overflow-wrap: anywhere;
  }

  .system-banner > div {
    display: flex;
  }

  .main {
    flex: 1 1 auto;
    gap: var(--_system-banner-gap);
    min-inline-size: 0;
  }

  :host([align="center"]) .main {
    justify-content: center;
  }

  .leading {
    display: flex;
    flex: 0 0 auto;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    inline-size: var(--_system-banner-glyph-box);
    block-size: var(--_system-banner-glyph-box);
    --icon-size: var(--_system-banner-glyph-size);
  }

  .text {
    display: flex;
    flex-direction: column;
    flex: 1 1 auto;
    min-inline-size: 0;
    padding-block: var(--_system-banner-text-padding);
  }

  :host([align="center"]) .text {
    flex-grow: 0;
  }

  /* Desktop, single line: the title and the actions share one row. */
  :host([layout="desktop"]) .text:not(.multiline) {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    column-gap: var(--_system-banner-actions-gap);
    padding-block: var(--space-none);
  }

  :host([layout="desktop"]) .text:not(.multiline) .title {
    flex: 1 1 0;
    min-inline-size: 0;
    padding-block: var(--space-sm);
  }

  /* Desktop, multiline: the title and description are padded as a block, separate from the actions. */
  :host([layout="desktop"]) .text.multiline {
    padding-block: var(--space-2xs);
  }

  :host([layout="desktop"]) .text.multiline .title {
    padding-block-start: var(--space-2xs);
  }

  .title {
    font: var(--_system-banner-title-font);
  }

  .description {
    padding-block: var(--_system-banner-description-padding);
    font: var(--body-small);
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-sm);
    padding-block: var(--_system-banner-actions-padding);
  }

  /* Slotted actions sit on a strong fill, so they take dark-mode tokens: an outline-contrast button renders white. */
  slot[name="actions"]::slotted(*) {
    color-scheme: dark;
  }

  .text.multiline .actions,
  :host(:not([layout="desktop"])) .actions {
    margin-block-start: var(--_system-banner-actions-gap);
  }

  .dismiss {
    display: inline-flex;
    flex: 0 0 auto;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    inline-size: var(--_system-banner-dismiss-box);
    block-size: var(--_system-banner-dismiss-box);
    padding: var(--space-2xs);
    color: var(--_system-banner-icon-color);
    --icon-color: var(--_system-banner-icon-color);
    --icon-size: var(--_system-banner-dismiss-glyph-size);
    background: var(--interactive-ghost-background-default);
    border: none;
    border-radius: var(--radius-element-sm);
    cursor: pointer;
  }

  .dismiss:focus-visible {
    outline: var(--stroke-thick) solid var(--border-focus);
    outline-offset: var(--stroke-thin);
  }

  :host([rounded]) > .system-banner {
    border-radius: var(--radius-none) !important;
  }

  .system-banner .none {
    display: none;
  }
`;
