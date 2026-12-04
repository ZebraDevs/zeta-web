import { css } from "lit";
export default css`
  :host {
    display: flex;
    align-items: stretch;
    justify-content: space-between;
    position: relative;
  }

  /* The top border is drawn outside the bar's bounds, so the bar's height comes only from its items. */
  :host::before {
    content: "";
    position: absolute;
    inset-inline: 0;
    inset-block-start: calc(-1 * var(--stroke-thin));
    block-size: var(--stroke-thin);
    background-color: var(--border-default);
    pointer-events: none;
  }

  /* Each group hugs its content, and the host spaces the groups apart. */
  .slot,
  .right-slot {
    display: flex;
    align-items: stretch;
  }

  /* A single group fills the width and keeps its items at the start. This also lets legacy .spacer elements expand. */
  :host(:not([spacer])) .slot {
    flex: 1;
  }

  /* Not shrunk: the item row fills the width and spreads its items across it. */
  :host(:not([shrinkItems])) {
    justify-content: flex-start;
  }

  :host(:not([shrinkItems])) .slot {
    flex: 1;
    justify-content: space-between;
  }

  /* Items keep their natural width in both modes. */
  ::slotted(zeta-grid-menu-item) {
    flex: 0 0 auto;
    width: max-content;
  }

  /* Divider section: no width of its own, full height, with the rule inset from the top and bottom edges. */
  .divider-section {
    display: flex;
    flex-direction: column;
    flex: 0 0 auto;
    align-self: stretch;
    inline-size: 0;
    padding-block: var(--space-sm);
  }

  .divider {
    flex: 1 0 auto;
    inline-size: var(--stroke-thin);
    background-color: var(--border-default);
  }

  /* Action slot: end of the bar, with a leading inset. */
  .action {
    display: flex;
    flex: 0 0 auto;
    align-items: center;
    align-self: stretch;
    padding-inline-start: var(--space-lg);
  }

  /* Legacy markup: <div class="divider"> placed directly between items. */
  ::slotted(.divider)::before {
    content: "";
    width: var(--stroke-thin);
    background-color: var(--border-default);
    display: block;
    height: 100%;
    position: absolute;
    left: 50%;
  }

  ::slotted(.divider) {
    display: flex;
    flex: 2;
    position: relative;
    margin: var(--space-sm) 0;
  }

  /* Legacy markup: <div class="spacer"> placed directly between items. */
  ::slotted(.spacer) {
    display: flex;
    flex: 1;
  }

  :host([shrinkItems]) ::slotted(zeta-button) {
    flex: 0;
  }

  :host([shrinkItems]) ::slotted(.divider) {
    flex: 0;
    width: 62px;
    margin: 0 var(--space-3xl);
  }

  ::slotted(zeta-button:not([slot])) {
    margin: var(--space-lg) var(--space-xl);
    flex: 1;
  }
`;
