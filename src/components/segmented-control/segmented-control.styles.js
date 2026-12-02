import { css } from "lit";

export default css`
  :host {
    --_segmented-track-background: var(--segmented-control-background, var(--interactive-neutral-background-pressed));
    /* Inherited by the slotted segments. */
    --segmented-control-active-background: var(--interactive-neutral-background-focused);
    --_segmented-active-foreground: var(--foreground-primary);

    display: flex;
    position: relative;
    width: fit-content;
    z-index: 0;
    user-select: none;
  }

  :host([flavor="inverse"]) {
    --_segmented-track-background: var(--segmented-control-background, var(--interactive-neutral-background-default));
    --segmented-control-active-background: var(--interactive-inverse-background-focused);
    --_segmented-active-foreground: var(--foreground-inverse);
  }

  /* The inverse track has a real border, which adds to the size (46px tall rather than 44px). */
  :host([flavor="inverse"]) > * {
    border: var(--stroke-thin) solid var(--border-default);
  }

  .indicator {
    position: absolute;
    top: 0;
    left: 0;
    transition:
      transform 0.15s ease-in,
      width 0.15s ease-in,
      height 0.15s ease-in;
    z-index: 1;
    background-color: var(--segmented-control-active-background);
  }

  :host > * {
    display: flex;
    gap: var(--space-2xs);
    width: fit-content;
    padding: var(--space-2xs);
    background-color: var(--_segmented-track-background);
  }

  ::slotted(zeta-segmented-item) {
    z-index: 2;
  }

  ::slotted(:not(zeta-segmented-item)) {
    display: none;
  }

  @media (prefers-reduced-motion: reduce) {
    .indicator {
      transition: none;
    }
  }
`;
