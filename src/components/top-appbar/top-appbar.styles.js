import { css } from "lit";

export default css`
  header {
    display: flex;
    height: fit-content;
    flex-direction: column;
    gap: var(--space-sm);
    background-color: var(--surface-section);
    padding: var(--space-md) var(--space-sm);
  }

  header.extended {
    gap: var(--space-lg);
  }

  :host([shape="rounded"]) header {
    border-radius: var(--radius-element-sm);
  }

  .body {
    gap: var(--space-md);
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: var(--control-sm);
  }

  header.contextual .body {
    gap: 0;
  }

  header.search .body {
    justify-content: flex-start;
  }

  .title {
    flex: 1;
    display: flex;
    font: var(--label-large);
    color: var(--foreground-primary);
  }

  header.extended .title {
    padding: 0 var(--space-sm);
  }

  header.centered .title {
    justify-content: center;
    font: var(--label-medium);
  }

  header.contextual .title,
  header.contextual-alt .title {
    font: var(--label-medium);
  }

  header.search .title {
    font: var(--body-small);
  }

  ::slotted(zeta-search) {
    --search-icon-display: none;
    --search-border-color: transparent;
    width: 100%;
  }
`;
