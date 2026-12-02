import { css } from "lit";
export default css`
  :host {
    --_tab-item-background: var(--interactive-ghost-background-default);
    --_tab-item-foreground: var(--foreground-secondary);
    --_tab-item-underline: var(--border-transparent);

    display: inline-flex;
    box-sizing: border-box;
    align-items: center;
    justify-content: center;
    gap: var(--space-sm);
    white-space: nowrap;
    background-color: var(--_tab-item-background);
    color: var(--_tab-item-foreground);
    padding: var(--space-md) var(--space-gutter);
    font: var(--label-medium);
    border-bottom: var(--stroke-thick) solid var(--_tab-item-underline);
    -webkit-tap-highlight-color: transparent;
  }

  :host([selected]),
  :host([active]) {
    --_tab-item-background: var(--interactive-ghost-background-focused);
    --_tab-item-foreground: var(--interactive-neutral-foreground-default);
    --_tab-item-underline: var(--interactive-primary-border-default);
  }

  @media (hover: hover), (hover: none) and (pointer: fine) {
    :host(:not([disabled]):hover) {
      --_tab-item-background: var(--interactive-ghost-background-hover);
    }
  }

  :host([disabled]) {
    --_tab-item-foreground: var(--interactive-neutral-foreground-disabled);
  }
`;
