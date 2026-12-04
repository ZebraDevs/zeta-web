import type { Meta, StoryObj } from "@storybook/web-components";
import { ZetaSystemBanner } from "../../components/system-banner/system-banner.js";
import { html, nothing } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";
import { ZetaIconNameList, type ZetaIconName } from "@zebra-fed/zeta-icons";
import "../../components/system-banner/system-banner.js";

const meta: Meta<ZetaSystemBanner | { leadingIcon: ZetaIconName; trailingIcon: ZetaIconName }> = {
  title: "Components/System Banner",
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: {
      url: "https://www.figma.com/design/hvRmnZZOZrmTW0wf8hbrt5/The-Zebra-Design-System?node-id=5350-6261&m=dev"
    },
    status: {
      type: "ready"
    }
  },
  component: "zeta-system-banner",
  args: {
    text: "Banner title",
    description: "Supporting text that gives the reader the detail they need.",
    layout: "mobile",
    align: "center",
    status: "default",
    rounded: true,
    leadingIcon: "star",
    trailingIcon: "star",
    hideLeadingIcon: false,
    hideDescription: false,
    hideActions: true,
    dismissible: false
  },
  argTypes: {
    status: {
      options: ["default", "positive", "info", "warning", "negative"],
      control: {
        type: "select"
      }
    },
    layout: {
      options: ["mobile", "desktop"],
      control: { type: "radio" }
    },
    align: {
      options: ["center", "start"],
      control: { type: "radio" }
    },
    leadingIcon: { options: [null, ...ZetaIconNameList], control: { type: "select" } },
    trailingIcon: { options: [null, ...ZetaIconNameList], control: { type: "select" } },
    description: { control: { type: "text" } },
    hideLeadingIcon: { control: { type: "boolean" } },
    hideDescription: { control: { type: "boolean" } },
    hideActions: { control: { type: "boolean" } },
    dismissible: { control: { type: "boolean" } }
  }
};
export default meta;

export const Banner: StoryObj = {
  argTypes: {
    slot: { table: { disable: true } }
  },
  render: args =>
    html`<zeta-system-banner
      layout=${ifDefined(args.layout)}
      .align=${args.align}
      status=${ifDefined(args.status)}
      text=${ifDefined(args.text)}
      description=${ifDefined(args.description)}
      .rounded=${args.rounded}
      .hideLeadingIcon=${args.hideLeadingIcon}
      .hideDescription=${args.hideDescription}
      .hideActions=${args.hideActions}
      .dismissible=${args.dismissible}
    >
      ${args.leadingIcon && args.leadingIcon.length > 1 ? html`<zeta-icon slot="leadingIcon">${args.leadingIcon}</zeta-icon>` : nothing}
      ${args.trailingIcon && args.trailingIcon.length > 1 ? html`<zeta-icon slot="trailingIcon">${args.trailingIcon}</zeta-icon>` : nothing}
    </zeta-system-banner>`
};
