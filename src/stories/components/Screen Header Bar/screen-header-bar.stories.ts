import type { Meta, StoryObj } from "@storybook/web-components";
import { html } from "lit";
import type { ZetaScreenHeaderBar } from "../../../components/screen-header-bar/screen-header-bar";
import "../../../components/screen-header-bar/screen-header-bar";
import "../../../components/button/button";

const meta: Meta<ZetaScreenHeaderBar> = {
  component: "zeta-screen-header-bar",
  title: "Components/Screen Header Bar",
  args: { title: "Add Subscribers", showLeadingIcon: true, rounded: true, backLabel: "Back" },
  argTypes: {
    title: { control: "text" },
    showLeadingIcon: { control: "boolean" },
    rounded: { control: "boolean" },
    backLabel: { control: "text" }
  },
  parameters: {
    design: {
      url: "https://www.figma.com/design/hvRmnZZOZrmTW0wf8hbrt5/The-Zebra-Design-System?node-id=5712-3566"
    },
    status: { type: "ready" }
  }
};
export default meta;

export const ScreenHeaderBar: StoryObj<ZetaScreenHeaderBar> = {
  render: ({ title, showLeadingIcon, rounded, backLabel }) => html`
    <zeta-screen-header-bar .title=${title} .showLeadingIcon=${showLeadingIcon} .rounded=${rounded} .backLabel=${backLabel}>
      <zeta-button .shape=${rounded ? "rounded" : "sharp"}>Button</zeta-button>
    </zeta-screen-header-bar>
  `
};

export const RootScreen: StoryObj<ZetaScreenHeaderBar> = {
  args: { showLeadingIcon: false, title: "Subscribers" },
  render: ScreenHeaderBar.render
};
