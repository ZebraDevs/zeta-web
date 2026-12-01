import type { Meta, StoryObj } from "@storybook/web-components";
import { html } from "lit";
import { ZetaDropdownMenuItem } from "../../../components/dropdown/menu-item/dropdown-menu-item.js";
import { ZetaIconNameList, type ZetaIconName } from "@zebra-fed/zeta-icons";

const meta: Meta<ZetaDropdownMenuItem & { icon: ZetaIconName }> = {
  component: "zeta-dropdown-menu-item",
  title: "Components/Dropdown",
  args: {
    rounded: true,
    disabled: false,
    selected: false,
    icon: "star",
    slot: "Menu Item"
  },
  argTypes: {
    size: {
      options: ["small", "medium", "large"],
      control: {
        type: "select"
      }
    },
    icon: {
      options: ZetaIconNameList,
      control: { type: "select" }
    },
    tabIndex: {
      table: { disable: true }
    }
  },
  parameters: {
    design: {
      url: "https://www.figma.com/design/hvRmnZZOZrmTW0wf8hbrt5/The-Zebra-Design-System?node-id=2402-6508&m=dev"
    },
    status: { type: "ready" }
  }
};

export default meta;

export const DropdownMenuItem: StoryObj<ZetaDropdownMenuItem & { icon: ZetaIconName }> = {
  render: args =>
    html`<zeta-dropdown-menu-item .rounded=${args.rounded} .disabled=${args.disabled} .selected=${args.selected} size=${args.size}>
      <zeta-icon .rounded=${args.rounded} slot="icon">${args.icon}</zeta-icon>
      ${args.slot}
    </zeta-dropdown-menu-item>`
};
