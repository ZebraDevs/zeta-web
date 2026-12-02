import { css } from "lit";

export default css`
  :host {
    --_segmented-item-foreground: var(--foreground-secondary);
    outline: none;
  }

  :host > * {
    box-sizing: border-box;
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-2xs);
    width: fit-content;
    /* 36px tall, as designed. */
    min-height: var(--scale-12);
    padding: var(--space-2xs) var(--space-lg);
    font: var(--label-medium);
    color: var(--_segmented-item-foreground);
    --icon-color: var(--_segmented-item-foreground);
    --icon-size: var(--control-icon-sm);
    cursor: pointer;
    transition: color 0.15s ease-in;
  }

  :host > .icon-and-label {
    padding-left: var(--space-md);
  }

  @media (hover: hover) {
    :host(:not([active]):hover) {
      --_segmented-item-foreground: var(--foreground-primary);
    }
  }

  :host([active]) {
    --_segmented-item-foreground: var(--_segmented-active-foreground, var(--foreground-primary));
  }

  :host([active]) > * {
    background-color: var(--segmented-control-active-background, var(--interactive-neutral-background-focused));
  }

  :host(:focus-visible) > * {
    outline: var(--stroke-thick) solid var(--border-focus);
    outline-offset: calc(-1 * var(--stroke-thick));
  }

  @media (prefers-reduced-motion: reduce) {
    :host > * {
      transition: none;
    }
  }
`;
