import { css } from "lit";
export default css`
  :host {
    display: flex;
    background-color: var(--tab-bar-background-color, var(--tab-bar-background, var(--surface-section)));
    justify-content: start;
  }

  :host([flavor="full-width"]) ::slotted(zeta-tab-item) {
    flex: 1 1 0;
  }

  :host([flavor="condensed"]) {
    display: inline-flex;
  }

  :host([flavor="condensed"]) ::slotted(zeta-tab-item) {
    flex: 0 0 auto;
  }
`;
