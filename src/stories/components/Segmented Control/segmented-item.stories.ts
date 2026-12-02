import type { Meta, StoryObj } from "@storybook/web-components";
import { ZetaSegmentedItem } from "../../../components/segmented-control/segmented-item.js";
import "../../../components/icon/icon.js";
import { html } from "lit";
import { ZetaIconNameList } from "@zebra-fed/zeta-icons";

const meta: Meta<ZetaSegmentedItem> = {
  component: "zeta-segmented-item",
  title: "Components/Segmented Control",
  args: {
    shape: "rounded",
    rounded: true,
    active: true
  },
  argTypes: {
    shape: { options: ["rounded", "sharp", "full"], control: { type: "select" } }
  },
  parameters: {
    design: {
      url: "https://www.figma.com/design/hvRmnZZOZrmTW0wf8hbrt5/The-Zebra-Design-System?node-id=5723-1813&m=dev"
    }
  }
};

export default meta;

export const SegmentedItemText: StoryObj<ZetaSegmentedItem> = {
  args: {
    slot: "Item 1"
  },
  render: props => {
    return html`<zeta-segmented-item .active=${props.active} .rounded=${props.rounded} .shape=${props.shape}>${props.slot}</zeta-segmented-item>`;
  }
};

export const SegmentedItemIcon: StoryObj<ZetaSegmentedItem> = {
  args: {
    slot: "star"
  },
  argTypes: {
    slot: {
      name: "Icon",
      options: ZetaIconNameList,
      control: {
        type: "select"
      }
    }
  },
  render: props => {
    return html`<zeta-segmented-item .active=${props.active} .rounded=${props.rounded} .shape=${props.shape} aria-label="Item"
      ><zeta-icon>${props.slot}</zeta-icon></zeta-segmented-item
    >`;
  }
};
