import { fixture, html, unsafeStatic, expect, elementUpdated } from "@open-wc/testing";
import type { ZetaDropdownMenuItem } from "../../components/dropdown/menu-item/dropdown-menu-item.js";
import type { ZetaIcon } from "../../components/icon/icon.js";
import "../../components/dropdown/menu-item/dropdown-menu-item.js";
import "../../index.css";
import { sendKeys } from "@web/test-runner-commands";
import { getCssVarPxValue, getCssVarColorValue, getSlottedIconName, disableShadowDOMTransitions } from "../utils.js";
// import sinon from "sinon";
import "../../components/dropdown/menu-item/dropdown-menu-item.js";

describe("zeta-dropdown-menu-item", () => {
  const text = "Menu Item";

  let subject: ZetaDropdownMenuItem;

  const createComponent = (
    template = `<zeta-dropdown-menu-item size="medium" rounded=true disabled=false>
    <zeta-icon slot="icon">star</zeta-icon>${text}</zeta-dropdown-menu-item>`
  ) => {
    // prettier-ignore
    return fixture<ZetaDropdownMenuItem>(html`${unsafeStatic(template)}`);
  };

  beforeEach(async () => {
    subject = await createComponent();
  });

  describe("Accessibility", () => {
    it("meets accessability requirements", async () => {
      const item: ZetaDropdownMenuItem = await fixture(html`<zeta-dropdown-menu-item><zeta-icon slot="icon">star</zeta-icon>${text}</zeta-dropdown-menu-item>`);
      await elementUpdated(item);

      await expect(item).shadowDom.to.be.accessible();
    });
  });

  describe("Content", () => {
    it("renders the given text", async () => {
      await expect(subject.lastChild?.nodeValue).to.equal(text);
    });

    it("renders an icon with the correct name with the 'default' type", async () => {
      const icon = await fixture(html`<zeta-icon slot="icon">star</zeta-icon>`);
      subject.appendChild(icon);
      await elementUpdated(subject);

      await expect(getSlottedIconName(subject)).to.equal("star");
    });

    it("sets the rounded attribute correctly", async () => {
      const rounded = true;
      subject.rounded = rounded;
      await elementUpdated(subject);

      await expect(subject.rounded).to.equal(rounded);
    });

    it("sets the disabled attribute correctly", async () => {
      const disabled = true;
      subject.disabled = disabled;
      await elementUpdated(subject);

      await expect(subject.disabled).to.equal(disabled);
    });
  });

  // describe("Dimensions", () => {});

  describe("Styling", () => {
    const getRow = () => subject.shadowRoot?.querySelector(".droppable-item") as HTMLElement;

    it("sets the correct colors when not disabled", async () => {
      subject.disabled = false;
      await elementUpdated(subject);

      const droppableItemElement = getRow();
      disableShadowDOMTransitions(subject);
      const style = window.getComputedStyle(droppableItemElement);

      await expect(style.color).to.equal(getCssVarColorValue(droppableItemElement, "--interactive-neutral-foreground-default"));
      await expect(style.backgroundColor).to.equal(getCssVarColorValue(droppableItemElement, "--interactive-ghost-background-default"));
    });

    it("sets the correct colors when disabled", async () => {
      subject.disabled = true;
      await elementUpdated(subject);

      const droppableItemElement = getRow();
      const style = window.getComputedStyle(droppableItemElement);

      await expect(style.color).to.equal(getCssVarColorValue(droppableItemElement, "--interactive-neutral-foreground-disabled"));
      await expect(style.backgroundColor).to.equal(getCssVarColorValue(droppableItemElement, "--interactive-ghost-background-disabled"));
    });

    it("sets the selected background and label color when selected", async () => {
      subject.selected = true;
      await elementUpdated(subject);

      const droppableItemElement = getRow();
      const style = window.getComputedStyle(droppableItemElement);

      await expect(style.color).to.equal(getCssVarColorValue(droppableItemElement, "--foreground-primary"));
      await expect(style.backgroundColor).to.equal(getCssVarColorValue(droppableItemElement, "--interactive-ghost-background-selected"));
    });

    it("reflects the selected attribute", async () => {
      subject.selected = true;
      await elementUpdated(subject);

      expect(subject.hasAttribute("selected")).to.be.true;
    });

    it("sets the icon color to the label color when not disabled", async () => {
      subject.disabled = false;
      await elementUpdated(subject);

      const iconElement = subject.querySelector("zeta-icon") as ZetaIcon;

      await expect(getCssVarColorValue(iconElement, "--icon-color")).to.equal(getCssVarColorValue(iconElement, "--interactive-neutral-foreground-default"));
    });

    it("sets the icon color to the disabled color when disabled", async () => {
      subject.disabled = true;
      await elementUpdated(subject);

      const iconElement = subject.querySelector("zeta-icon") as ZetaIcon;

      await expect(getCssVarColorValue(iconElement, "--icon-color")).to.equal(getCssVarColorValue(iconElement, "--interactive-neutral-foreground-disabled"));
    });

    it("has a fixed height of control-md", async () => {
      await expect(getRow().getBoundingClientRect().height).to.equal(getCssVarPxValue(subject, "--control-md"));
    });

    it("sets the correct padding and gap", async () => {
      const style = window.getComputedStyle(getRow());

      await expect(parseFloat(style.paddingLeft)).to.equal(getCssVarPxValue(subject, "--space-md"));
      await expect(parseFloat(style.paddingTop)).to.equal(getCssVarPxValue(subject, "--space-2xs"));
      await expect(parseFloat(style.columnGap)).to.equal(getCssVarPxValue(subject, "--space-sm"));
    });

    it("sets the correct border radius when rounded is true", async () => {
      subject.rounded = true;
      await elementUpdated(subject);

      const style = window.getComputedStyle(getRow());

      await expect(parseFloat(style.borderRadius)).to.equal(getCssVarPxValue(subject, "--radius-sm"));
    });

    it("sets the correct border radius when rounded is false", async () => {
      subject.rounded = false;
      await elementUpdated(subject);

      const style = window.getComputedStyle(getRow());

      await expect(parseFloat(style.borderRadius)).to.equal(getCssVarPxValue(subject, "--radius-none"));
    });
  });

  describe("Interaction", () => {
    it("draws the focus ring inside the row using the focus border token", async () => {
      await sendKeys({ press: "Tab" });
      await elementUpdated(subject);

      const row = subject.shadowRoot?.querySelector(".droppable-item") as HTMLElement;
      const style = window.getComputedStyle(row);

      await expect(parseFloat(style.outlineWidth)).to.equal(getCssVarPxValue(subject, "--stroke-thin"));
      await expect(style.outlineColor).to.equal(getCssVarColorValue(row, "--border-focus"));
      await expect(parseFloat(style.outlineOffset)).to.equal(-getCssVarPxValue(subject, "--stroke-thin"));
    });

    it("keeps the selected background when focused", async () => {
      subject.selected = true;
      await elementUpdated(subject);
      await sendKeys({ press: "Tab" });

      const row = subject.shadowRoot?.querySelector(".droppable-item") as HTMLElement;

      await expect(window.getComputedStyle(row).backgroundColor).to.equal(getCssVarColorValue(row, "--interactive-ghost-background-selected"));
    });

    it("has no trailing content by default", () => {
      const slot = subject.shadowRoot?.querySelector("slot[name='trailing']") as HTMLSlotElement;

      expect(slot).to.exist;
      expect(slot.assignedElements()).to.have.lengthOf(0);
    });

    it("renders content slotted into the trailing slot", async () => {
      const icon = await fixture(html`<zeta-icon slot="trailing">chevron_right</zeta-icon>`);
      subject.appendChild(icon);
      await elementUpdated(subject);

      const slot = subject.shadowRoot?.querySelector("slot[name='trailing']") as HTMLSlotElement;

      expect(slot.assignedElements()).to.include(icon);
    });
  });

  // describe("Golden", () => {});

  // describe("Performance", () => {});
});
