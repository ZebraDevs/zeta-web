import type { Meta, StoryObj } from "@storybook/web-components";
import { html } from "lit";
import { ZetaTabItem } from "../../../components/tab-bar/tab-item/tab-item.js";

const meta: Meta<ZetaTabItem> = {
  component: "zeta-tab-item",
  title: "Components/Tab Bar",
  args: {
    rounded: true,
    disabled: false,
    selected: false,
    badge: false
  },
  argTypes: {},
  parameters: {
    design: {
      url: "https://www.figma.com/design/hvRmnZZOZrmTW0wf8hbrt5/The-Zebra-Design-System?node-id=3635-1151&m=dev"
    }
  }
};
export default meta;

export const Item: StoryObj<ZetaTabItem> = {
  render: args =>
    html`<zeta-tab-item .rounded=${args.rounded} ?disabled=${args.disabled} ?selected=${args.selected} ?badge=${args.badge}>Tab Item</zeta-tab-item>`
};
