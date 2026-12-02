import type { Meta, StoryObj } from "@storybook/web-components";
import { html } from "lit";
import { ZetaTabBar } from "../../../components/tab-bar/tab-bar.js";
import "../../../components/tab-bar/tab-item/tab-item.js";

const meta: Meta<ZetaTabBar> = {
  component: "zeta-tab-bar",
  title: "Components/Tab Bar",
  args: {
    flavor: "full-width"
  },
  argTypes: {
    flavor: {
      control: "radio",
      options: ["full-width", "condensed"]
    }
  },
  parameters: {
    design: {
      url: "https://www.figma.com/design/hvRmnZZOZrmTW0wf8hbrt5/The-Zebra-Design-System?node-id=3640-2127&m=dev"
    },
    status: {
      type: "ready"
    }
  }
};
export default meta;

export const TabBar: StoryObj<ZetaTabBar> = {
  render: args =>
    html`<zeta-tab-bar flavor=${args.flavor}>
      <zeta-tab-item selected>Tab Item</zeta-tab-item>
      <zeta-tab-item>Tab Item</zeta-tab-item>
      <zeta-tab-item badge>Tab Item</zeta-tab-item>
      <zeta-tab-item disabled>Tab Item</zeta-tab-item>
    </zeta-tab-bar>`
};
