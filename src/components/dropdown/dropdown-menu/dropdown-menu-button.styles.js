import { css } from "lit";
export default css`
  :host {
    display: block;
    width: fit-content;
    -webkit-tap-highlight-color: transparent;
  }

  /* Checkbox and radio rows draw the real control, whose own target already spaces the label. */
  .droppable-item {
    height: var(--control-md);
    padding-block: 0;
    padding-inline: var(--space-none) var(--space-md);
    border-radius: var(--radius-none);
    background-color: var(--interactive-ghost-background-default);
  }

  @media (hover: hover), (hover: none) and (pointer: fine) {
    .droppable-item:hover {
      background-color: var(--interactive-ghost-background-hover);
    }
  }

  .droppable-item:active {
    background-color: var(--interactive-ghost-background-pressed);
  }

  :host([rounded]) .droppable-item {
    border-radius: var(--radius-sm);
  }
`;
