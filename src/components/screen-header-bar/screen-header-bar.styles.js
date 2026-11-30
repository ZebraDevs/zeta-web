import { css } from "lit";

export default css`
  :host {
    display: block;
  }

  header[part="root"] {
    display: flex;
    align-items: center;
    gap: var(--space-2xs);
    padding: var(--space-md) var(--space-md) var(--space-md) var(--space-sm);
    background-color: var(--interactive-ghost-background-default);
    border-radius: var(--radius-none);
  }

  /* Figma: ghost (transparent) back button. No button flavor is ghost with a dark icon, so use "custom". */
  zeta-icon-button {
    --button-color: var(--interactive-ghost-background-default);
    --button-hover-color: var(--interactive-ghost-background-hover);
    --button-active-color: var(--interactive-ghost-background-pressed);
    --button-text-color: var(--foreground-primary);
  }

  .heading {
    flex: 1;
    padding: 0 var(--space-gutter);
  }

  h1 {
    margin: 0;
    font: var(--title-large);
    color: var(--foreground-primary);
  }

  .action {
    display: flex;
    align-items: center;
    gap: var(--space-2xs);
  }
`;
