import { css } from "lit";
export default css`
  :host {
    display: block;
    --_item-background: var(--interactive-ghost-background-default);
    --_item-background-hover: var(--interactive-ghost-background-hover);
    --_item-background-pressed: var(--interactive-ghost-background-pressed);
    --_item-foreground: var(--interactive-neutral-foreground-default);
    --_item-height: var(--control-md);
    --_item-padding-block: var(--space-2xs);
    --_item-padding-inline: var(--space-md);
    --_item-gap: var(--space-sm);
    --_item-label-inset-start: var(--space-2xs);
    --_item-label-inset-end: var(--space-xl);
    --_item-icon-size: var(--control-icon-sm);
    --_item-radius: var(--radius-none);
    --_item-font: var(--label-medium);
  }

  :host([rounded]) {
    --_item-radius: var(--radius-sm);
  }

  /* Size Variants. Medium is the default and matches the Figma design. */
  :host([size="small"]) {
    --_item-height: var(--control-sm);
    --_item-padding-inline: var(--space-sm);
    --_item-gap: var(--space-2xs);
  }

  :host([size="large"]) {
    --_item-height: var(--control-lg);
    --_item-padding-inline: var(--space-lg);
  }

  :host([selected]) {
    --_item-background: var(--interactive-ghost-background-selected);
    --_item-background-hover: var(--interactive-ghost-background-selected);
    --_item-foreground: var(--foreground-primary);
  }

  :host([disabled]) {
    --_item-background: var(--interactive-ghost-background-disabled);
    --_item-background-hover: var(--interactive-ghost-background-disabled);
    --_item-background-pressed: var(--interactive-ghost-background-disabled);
    --_item-foreground: var(--interactive-neutral-foreground-disabled);
  }

  .droppable-item {
    display: flex;
    box-sizing: border-box;
    align-items: center;
    justify-content: flex-start;
    flex: 1;
    block-size: var(--_item-height);
    padding: var(--_item-padding-block) var(--_item-padding-inline);
    gap: var(--_item-gap);
    background-color: var(--_item-background);
    color: var(--_item-foreground);
    font: var(--_item-font);
    user-select: none;
    -webkit-tap-highlight-color: transparent;
  }

  /* More specific than the Contourable mixin's ":host > *" so the row uses the menu item radius tokens. */
  :host .droppable-item {
    border-radius: var(--_item-radius);
  }

  .label {
    display: flex;
    flex: 1;
    align-items: center;
    white-space: nowrap;
    padding-inline: var(--_item-label-inset-start) var(--_item-label-inset-end);
  }

  @media (hover: hover), (hover: none) and (pointer: fine) {
    .droppable-item:hover {
      background-color: var(--_item-background-hover);
    }
  }

  .droppable-item:active {
    background-color: var(--_item-background-pressed);
  }

  /* Focus is a ring drawn inside the row so it never overlaps a neighbouring row or the panel padding. */
  :host .droppable-item:focus-visible,
  :host .droppable-item.interactive-target:focus-visible,
  :host(:focus-visible) .droppable-item.interactive-target {
    outline-width: var(--stroke-thin);
    outline-style: solid;
    outline-color: var(--border-focus);
    outline-offset: calc(var(--stroke-thin) * -1);
  }

  ::slotted(zeta-icon) {
    --icon-size: var(--_item-icon-size);
    --icon-color: var(--_item-foreground);
  }

  /* The Interactive mixin colours a disabled icon with --foreground-disabled. Figma uses the neutral disabled token. */
  :host([disabled]) .droppable-item ::slotted(zeta-icon) {
    --icon-color: var(--_item-foreground);
  }
`;
