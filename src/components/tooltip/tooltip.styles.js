import { css } from "lit";
export default css`
  :host {
    --_tooltip-background: var(--surface-inverse);
    --_tooltip-foreground: var(--foreground-inverse);
    --_tooltip-radius: var(--radius-none);
    --_tooltip-shadow-color: var(--shadow-soft);
    --_tooltip-enter-x: 0;
    --_tooltip-enter-y: 0;
  }

  :host([rounded]) {
    --_tooltip-radius: var(--radius-sm);
  }

  .container {
    display: flex;
    align-items: center;
    justify-content: center;
    width: fit-content;
    height: fit-content;
    background: var(--_tooltip-background);
    padding: var(--space-2xs) var(--space-sm);
    border-radius: var(--_tooltip-radius);
    position: relative;
    box-shadow:
      var(--shadow-small-x) var(--shadow-small-y) var(--shadow-small-blur) var(--_tooltip-shadow-color),
      var(--shadow-medium-x) var(--shadow-medium-y) var(--shadow-medium-blur) var(--_tooltip-shadow-color);
    animation: tooltip-enter var(--animations-smooth);
  }

  slot {
    display: flex;
    justify-content: center;
    align-items: center;
    font: var(--label-small);
    color: var(--_tooltip-foreground);
    --icon-color: var(--_tooltip-foreground);
    --icon-size: var(--label-small);
  }

  .point {
    fill: var(--_tooltip-background);
    position: absolute;

    path {
      fill: inherit;
    }
  }

  /* The bubble slides toward its trigger, i.e. in from the side away from the tip. */
  :host([point="bottom"]) {
    --_tooltip-enter-y: calc(-1 * var(--space-2xs));

    .point {
      bottom: -4px;
    }
  }

  :host([point="right"]) {
    --_tooltip-enter-x: calc(-1 * var(--space-2xs));

    .point {
      transform: rotate(-90deg);
      right: -6px;
    }
  }

  :host([point="left"]) {
    --_tooltip-enter-x: var(--space-2xs);

    .point {
      transform: rotate(90deg);
      left: -6px;
    }
  }

  :host([point="top"]) {
    --_tooltip-enter-y: var(--space-2xs);

    .point {
      transform: rotate(180deg);
      top: -4px;
    }
  }

  @keyframes tooltip-enter {
    from {
      opacity: 0;
      translate: var(--_tooltip-enter-x) var(--_tooltip-enter-y);
    }
    to {
      opacity: 1;
      translate: 0 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .container {
      animation: none;
    }
  }
`;
