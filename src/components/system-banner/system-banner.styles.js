import { css } from "lit";

export default css`
  /*
   * Every status is a strong feedback fill with white text, so the banner looks the same on any page. Pinning
   * color-scheme to light keeps the light-dark() feedback tokens on their light values, where white text passes contrast.
   */
  :host {
    color-scheme: light;
    --_system-banner-background-color: var(--feedback-success-background-strong);
    --_system-banner-foreground-color: var(--foreground-on-strong);
    --_system-banner-icon-color: var(--foreground-on-strong);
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
    gap: var(--space-sm);
    min-block-size: var(--space-2xl);
    padding: var(--space-sm) var(--space-lg);
    color: var(--system-banner-foreground-color, var(--_system-banner-foreground-color));
    background: var(--system-banner-background-color, var(--_system-banner-background-color));
    --icon-color: var(--_system-banner-icon-color);
    white-space: normal;
    overflow-wrap: anywhere;
  }

  .system-banner > div {
    display: flex;
  }

  .text {
    display: flex;
    flex-direction: column;
    gap: var(--space-2xs);
    min-inline-size: 0;
  }

  .title {
    font: var(--label-large);
  }

  .description {
    font: var(--body-small);
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-sm);
    margin-block-start: var(--space-sm);
  }

  .dismiss {
    display: inline-flex;
    flex: 0 0 auto;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    inline-size: var(--control-sm);
    block-size: var(--control-sm);
    padding: var(--space-2xs);
    color: var(--_system-banner-icon-color);
    --icon-color: var(--_system-banner-icon-color);
    --icon-size: var(--control-icon-sm);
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

  .none {
    display: none;
  }
`;
