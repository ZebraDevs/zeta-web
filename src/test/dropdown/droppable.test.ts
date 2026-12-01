import { fixture, html, unsafeStatic, expect, elementUpdated } from "@open-wc/testing";
import type { ZetaDroppable } from "../../components/dropdown/droppable.js";
import "../../components/dropdown/droppable.js";
import "../../components/button/button.js";
import "../../index.css";
import { getCssVarColorValue, getCssVarPxValue } from "../utils.js";

describe("zeta-droppable", () => {
  let subject: ZetaDroppable;

  const createComponent = (
    template = `<zeta-droppable rounded=true ?open="true">
          
        </zeta-droppable>`
  ) => {
    // prettier-ignore
    return fixture<ZetaDroppable>(html`${unsafeStatic(template)}`);
  };

  beforeEach(async () => {
    subject = await createComponent();
  });

  describe("Accessibility", () => {
    it("meets accessability requirements", async () => {
      await expect(subject).shadowDom.to.be.accessible();
    });
  });

  describe("Content", () => {
    it("sets the open attribute correctly", async () => {
      let open = true;
      subject.open = open;
      await elementUpdated(subject);

      await expect(subject.open).to.equal(open);

      open = false;
      subject.open = open;
      await elementUpdated(subject);

      await expect(subject.open).to.equal(open);
    });

    it("is visible when open is true", async () => {
      subject.open = true;
      await elementUpdated(subject);

      const style = getComputedStyle(subject);

      await expect(style.display).to.not.equal("none");
    });

    it("is not visible when open is false", async () => {
      subject.open = false;
      await elementUpdated(subject);

      const style = getComputedStyle(subject);

      await expect(style.display).to.equal("none");
    });

    it("sets the compact attribute correctly", async () => {
      subject.compact = true;
      await elementUpdated(subject);

      await expect(subject.compact).to.equal(true);
      await expect(subject.hasAttribute("compact")).to.equal(true);
    });

    it("sets the rounded attribute correctly", async () => {
      const rounded = true;
      subject.rounded = rounded;
      await elementUpdated(subject);

      await expect(subject.rounded).to.equal(rounded);
    });
  });

  describe("Dimensions", () => {
    it("ensures the droppable does not exceed the dropdown menu button width when dropdown menu item text is long", async () => {
      // Create a zeta-button as the anchor
      const anchorButton = document.createElement("zeta-button");
      anchorButton.textContent = "Dropdown";
      anchorButton.setAttribute("size", "medium");
      document.body.appendChild(anchorButton);
      await elementUpdated(anchorButton);

      subject.anchor = anchorButton;
      subject.matchParentWidth = true;
      subject.open = true;
      await elementUpdated(subject);

      const longText = "This is a very long dropdown menu item text to test the width of the droppable component.";
      subject.innerHTML = `<zeta-dropdown-menu-item>${longText}</zeta-dropdown-menu-item>`;
      await elementUpdated(subject);

      const droppableWidth = subject.getBoundingClientRect().width;
      const buttonWidth = anchorButton.getBoundingClientRect().width;

      // The droppable width should match the button width
      await expect(droppableWidth).to.equal(buttonWidth);

      // Check overflow-x: auto
      const computedStyle = window.getComputedStyle(subject);
      await expect(computedStyle.overflowX).to.equal("auto");

      // Clean up
      document.body.removeChild(anchorButton);
    });
  });

  describe("Styling", () => {
    it("sets the correct border radius when rounded is true", async () => {
      subject.rounded = true;
      await elementUpdated(subject);

      const style = getComputedStyle(subject);

      await expect(parseFloat(style.borderRadius)).to.equal(getCssVarPxValue(subject, "--radius-element-md"));
    });

    it("sets the correct border radius when rounded is false", async () => {
      subject.rounded = false;
      await elementUpdated(subject);

      const style = getComputedStyle(subject);

      await expect(parseFloat(style.borderRadius)).to.equal(getCssVarPxValue(subject, "--radius-none"));
    });

    it("uses the menu surface as its background", async () => {
      await expect(getComputedStyle(subject).backgroundColor).to.equal(getCssVarColorValue(subject, "--surface-menu"));
    });

    it("has a two layer elevation shadow using the soft shadow color", () => {
      const boxShadow = getComputedStyle(subject).boxShadow;

      expect(boxShadow).to.include(getCssVarColorValue(subject, "--shadow-soft"));
      expect(boxShadow.split("rgb").length - 1).to.equal(2);
    });

    it("pads the panel with the card space", async () => {
      const style = getComputedStyle(subject);

      await expect(parseFloat(style.paddingTop)).to.equal(getCssVarPxValue(subject, "--space-card"));
      await expect(parseFloat(style.paddingLeft)).to.equal(getCssVarPxValue(subject, "--space-card"));
    });

    it("tightens the padding when compact is true", async () => {
      subject.compact = true;
      await elementUpdated(subject);

      const style = getComputedStyle(subject);

      await expect(parseFloat(style.paddingTop)).to.equal(getCssVarPxValue(subject, "--space-xs"));
      await expect(parseFloat(style.paddingRight)).to.equal(getCssVarPxValue(subject, "--space-xs"));
    });

    it("uses the 2xs space as the gap between rows", async () => {
      await expect(parseFloat(getComputedStyle(subject).rowGap)).to.equal(getCssVarPxValue(subject, "--space-2xs"));
    });
  });
  // describe("Interaction", () => {});

  // describe("Golden", () => {});

  // describe("Performance", () => {});
});
