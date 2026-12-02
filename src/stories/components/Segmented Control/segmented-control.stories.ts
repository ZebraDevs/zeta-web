import type { Meta, StoryObj } from "@storybook/web-components";
import type { ZetaSegmentedControl } from "../../../components/segmented-control/segmented-control";
import { html } from "lit";
import "../../../components/segmented-control/segmented-control";
import "../../../components/segmented-control/segmented-item";
import "../../../components/icon/icon";

const meta: Meta<ZetaSegmentedControl> = {
  title: "Components/Segmented Control",
  component: "zeta-segmented-control",
  args: {
    shape: "rounded",
    rounded: true,
    flavor: "default"
  },
  argTypes: {
    shape: { options: ["rounded", "sharp", "full"], control: { type: "select" } },
    flavor: { options: ["default", "inverse"], control: { type: "radio" } }
  },
  parameters: {
    design: {
      url: "https://www.figma.com/design/hvRmnZZOZrmTW0wf8hbrt5/The-Zebra-Design-System?node-id=5757-774&m=dev"
    },
    status: {
      type: "ready"
    }
  }
};

export default meta;

export const SegmentedControl: StoryObj<ZetaSegmentedControl> = {
  argTypes: { slot: { table: { disable: true } } },
  render: args => html`
    <zeta-segmented-control aria-label="Example options" .rounded=${args.rounded} .shape=${args.shape} .flavor=${args.flavor}>
      <zeta-segmented-item>Item 1</zeta-segmented-item>
      <zeta-segmented-item>Item 2</zeta-segmented-item>
      <zeta-segmented-item active>Item 3</zeta-segmented-item>
      <zeta-segmented-item>Item 4</zeta-segmented-item>
    </zeta-segmented-control>
  `
};

export const SegmentedControlWithIcons: StoryObj<ZetaSegmentedControl> = {
  argTypes: { slot: { table: { disable: true } } },
  render: args => html`
    <zeta-segmented-control aria-label="Example options" .rounded=${args.rounded} .shape=${args.shape} .flavor=${args.flavor}>
      <zeta-segmented-item active aria-label="Item 1"><zeta-icon>star</zeta-icon></zeta-segmented-item>
      <zeta-segmented-item aria-label="Item 2"><zeta-icon>star</zeta-icon></zeta-segmented-item>
      <zeta-segmented-item aria-label="Item 3"><zeta-icon>star</zeta-icon></zeta-segmented-item>
    </zeta-segmented-control>
  `
};

export const SegmentedControlWithIconsAndText: StoryObj<ZetaSegmentedControl> = {
  argTypes: { slot: { table: { disable: true } } },
  render: args => html`
    <zeta-segmented-control aria-label="Example options" .rounded=${args.rounded} .shape=${args.shape} .flavor=${args.flavor}>
      <zeta-segmented-item active><zeta-icon>star</zeta-icon>Item 1</zeta-segmented-item>
      <zeta-segmented-item><zeta-icon>star</zeta-icon>Item 2</zeta-segmented-item>
      <zeta-segmented-item><zeta-icon>star</zeta-icon>Item 3</zeta-segmented-item>
    </zeta-segmented-control>
  `
};
