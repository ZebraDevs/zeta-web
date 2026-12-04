import type { Meta, StoryObj } from "@storybook/web-components";
import { html, nothing } from "lit";
import { ZetaNavigationBar } from "../../../components/navigation-bar/navigation-bar.js";
import "../../../components/grid-menu-item/grid-menu-item.js";
import "../../../components/button/button.js";

type _navBarType = ZetaNavigationBar & {
  numItems: number;
  selected: number;
  notificationValue: string | boolean;
};

const staticArgTypes = {
  numItems: { table: { disable: true } },
  selected: { table: { disable: true } },
  notificationValue: { table: { disable: true } },
  shrinkItems: { table: { disable: true } },
  spacer: { table: { disable: true } },
  showDivider: { table: { disable: true } },
  showActionSlot: { table: { disable: true } },
  slot: { table: { disable: true } }
};

const meta: Meta<_navBarType> = {
  component: "zeta-navigation-bar",
  title: "Components/Navigation Bar",
  args: {
    numItems: 4,
    selected: 1,
    shrinkItems: false,
    spacer: false,
    showDivider: false,
    showActionSlot: false
  },
  argTypes: {
    numItems: {
      control: {
        type: "range",
        min: 2,
        max: 6,
        step: 1
      }
    },
    selected: {
      control: {
        type: "range",
        min: 0,
        max: 6,
        step: 1
      }
    },
    notificationValue: {
      options: [true, false, "1", "2", "3", "4", "5", "6", "7", "8", "9", "+"],
      control: {
        type: "select"
      }
    },
    slot: { table: { disable: true } }
  },
  parameters: {
    design: {
      url: "https://www.figma.com/design/hvRmnZZOZrmTW0wf8hbrt5/The-Zebra-Design-System?node-id=3077-8391&m=dev"
    },
    status: {
      type: "ready"
    }
  }
};

export default meta;

/** Renders the playground items. With `spacer`, the second half moves into the `right` slot. */
const renderItems = (args: _navBarType, content: (index: number) => unknown) => {
  const rightGroupStart = Math.ceil(args.numItems / 2);
  return Array.from({ length: args.numItems }, (_, index) => {
    const inRightGroup = args.spacer && index >= rightGroupStart;
    return html`<zeta-grid-menu-item
      slot=${inRightGroup ? "right" : nothing}
      .active=${args.selected === index + 1}
      .notificationValue=${args.notificationValue}
      >${content(index)}</zeta-grid-menu-item
    >`;
  });
};

const renderBar = (args: _navBarType, items: unknown) => html`
  <zeta-navigation-bar ?shrinkItems=${args.shrinkItems} ?spacer=${args.spacer} ?showDivider=${args.showDivider} ?showActionSlot=${args.showActionSlot}>
    ${items} ${args.showActionSlot ? html`<zeta-button slot="action">Button</zeta-button>` : nothing}
  </zeta-navigation-bar>
`;

export const BarIconAndLabel: StoryObj<_navBarType> = {
  render: args =>
    renderBar(
      args,
      renderItems(args, () => html`<zeta-icon slot="icon">star</zeta-icon>Label`)
    )
};

export const BarIconsOnly: StoryObj<_navBarType> = {
  render: args =>
    renderBar(
      args,
      renderItems(args, () => html`<zeta-icon slot="icon">star</zeta-icon>`)
    )
};

export const WithDivider: StoryObj<_navBarType> = {
  argTypes: staticArgTypes,

  render: () => {
    return html`<zeta-navigation-bar shrinkItems spacer showDivider>
      <zeta-grid-menu-item .active=${true}><zeta-icon slot="icon">star</zeta-icon>Label</zeta-grid-menu-item>
      <zeta-grid-menu-item><zeta-icon slot="icon">star</zeta-icon>Label</zeta-grid-menu-item>
      <zeta-grid-menu-item slot="right"><zeta-icon slot="icon">star</zeta-icon>Label</zeta-grid-menu-item>
      <zeta-grid-menu-item slot="right"><zeta-icon slot="icon">star</zeta-icon>Label</zeta-grid-menu-item>
    </zeta-navigation-bar>`;
  }
};

export const WithSpacer: StoryObj<_navBarType> = {
  argTypes: staticArgTypes,

  render: () => {
    return html`<zeta-navigation-bar shrinkItems spacer>
      <zeta-grid-menu-item .active=${true}><zeta-icon slot="icon">star</zeta-icon>Label</zeta-grid-menu-item>
      <zeta-grid-menu-item><zeta-icon slot="icon">star</zeta-icon>Label</zeta-grid-menu-item>
      <zeta-grid-menu-item slot="right"><zeta-icon slot="icon">star</zeta-icon>Label</zeta-grid-menu-item>
      <zeta-grid-menu-item slot="right"><zeta-icon slot="icon">star</zeta-icon>Label</zeta-grid-menu-item>
    </zeta-navigation-bar>`;
  }
};

export const WithButton: StoryObj<_navBarType> = {
  argTypes: staticArgTypes,

  render: () => {
    return html`<zeta-navigation-bar showActionSlot>
      <zeta-grid-menu-item .active=${true}><zeta-icon slot="icon">star</zeta-icon>Label</zeta-grid-menu-item>
      <zeta-grid-menu-item><zeta-icon slot="icon">star</zeta-icon>Label</zeta-grid-menu-item>
      <zeta-grid-menu-item><zeta-icon slot="icon">star</zeta-icon>Label</zeta-grid-menu-item>
      <zeta-button slot="action">Button</zeta-button>
    </zeta-navigation-bar>`;
  }
};
