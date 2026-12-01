import { css } from "lit";
export default css`
  :host {
    --_droppable-background: var(--surface-menu);
    --_droppable-padding: var(--space-card);
    --_droppable-gap: var(--space-2xs);
    --_droppable-radius: var(--radius-none);
    --_droppable-shadow-color: var(--shadow-soft);

    display: none;
    position: absolute;
  }

  :host([rounded]) {
    --_droppable-radius: var(--radius-element-md);
  }

  :host([compact]) {
    --_droppable-padding: var(--space-xs);
  }

  :host([open]) {
    display: flex;
    flex-direction: column;
    background-color: var(--_droppable-background);
    gap: var(--_droppable-gap);
    padding: var(--_droppable-padding);
    border-radius: var(--_droppable-radius);
    box-shadow:
      var(--shadow-small-x) var(--shadow-small-y) var(--shadow-small-blur) var(--_droppable-shadow-color),
      var(--shadow-medium-x) var(--shadow-medium-y) var(--shadow-medium-blur) var(--_droppable-shadow-color);
    z-index: 5;
    overflow-x: auto;
  }
`;
