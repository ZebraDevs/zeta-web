import { fixture, html, expect } from "@open-wc/testing";
import type { ZetaTooltip } from "../../components/tooltip/tooltip.js";
import { getCssVarColorValue, getCssVarPxValue, getCssVarValue } from "../utils";
import "../../components/tooltip/tooltip.js";
import "../../index.css";
import { contrastTest } from "../accessibility-utils/accessibility-test-runner.js";

describe("zeta-tooltip", () => {
  let subject: ZetaTooltip;

  const createComponent = async (template = html`<zeta-tooltip>Label</zeta-tooltip>`) => fixture<ZetaTooltip>(template);
  const getContainer = () => subject.shadowRoot!.querySelector(".container") as HTMLDivElement;
  const getSlot = () => subject.shadowRoot!.querySelector("slot") as HTMLSlotElement;
  const getPoint = () => subject.shadowRoot!.querySelector(".point") as SVGElement;

  beforeEach(async () => {
    subject = await createComponent();
  });

  describe("Accessibility", () => {
    it("meets accessibility requirements", async () => {
      await expect(subject).shadowDom.to.be.accessible();
    });

    it("meets contrast requirements", async () => {
      await contrastTest("Tooltip", getSlot(), getContainer());
    });
  });

  describe("Content", () => {
    it("renders the slotted label", () => {
      expect(getSlot().assignedNodes({ flatten: true })[0].textContent).to.equal("Label");
    });

    it("renders a pointer", () => {
      expect(getPoint()).to.exist;
    });

    it("defaults to pointing from the bottom and rounded", () => {
      expect(subject.point).to.equal("bottom");
      expect(subject.rounded).to.be.true;
    });

    it("reflects point as an attribute", async () => {
      subject = await createComponent(html`<zeta-tooltip point="left">Label</zeta-tooltip>`);

      expect(subject.point).to.equal("left");
      expect(subject.getAttribute("point")).to.equal("left");
    });

    it("renders a different pointer tip for rounded and sharp", async () => {
      const roundedPath = getPoint().querySelector("path")!.getAttribute("d");
      subject.rounded = false;
      await subject.updateComplete;

      expect(getPoint().querySelector("path")!.getAttribute("d")).to.not.equal(roundedPath);
    });
  });

  describe("Dimensions", () => {
    it("pads the label with space-2xs vertically and space-sm horizontally", () => {
      const style = getComputedStyle(getContainer());

      expect(parseFloat(style.paddingTop)).to.equal(getCssVarPxValue(subject, "--space-2xs"));
      expect(parseFloat(style.paddingBottom)).to.equal(getCssVarPxValue(subject, "--space-2xs"));
      expect(parseFloat(style.paddingLeft)).to.equal(getCssVarPxValue(subject, "--space-sm"));
      expect(parseFloat(style.paddingRight)).to.equal(getCssVarPxValue(subject, "--space-sm"));
    });

    it("hugs its label", async () => {
      const short = getContainer().getBoundingClientRect().width;
      subject = await createComponent(html`<zeta-tooltip>A much longer label</zeta-tooltip>`);

      expect(getContainer().getBoundingClientRect().width).to.be.greaterThan(short);
    });

    it("draws the pointer outside the bubble", () => {
      expect(getComputedStyle(getPoint()).position).to.equal("absolute");
    });
  });

  describe("Styling", () => {
    it("uses the inverse surface and foreground", () => {
      expect(getComputedStyle(getContainer()).backgroundColor).to.equal(getCssVarColorValue(subject, "--surface-inverse"));
      expect(getComputedStyle(getSlot()).color).to.equal(getCssVarColorValue(subject, "--foreground-inverse"));
    });

    it("fills the pointer with the same color as the bubble", () => {
      expect(getComputedStyle(getPoint()).fill).to.equal(getComputedStyle(getContainer()).backgroundColor);
    });

    it("uses the small label typography", () => {
      expect(parseFloat(getComputedStyle(getSlot()).fontSize)).to.equal(getCssVarPxValue(subject, "--label-small-font-size"));
    });

    it("uses radius-sm when rounded", () => {
      expect(getComputedStyle(getContainer()).borderRadius).to.equal(getCssVarValue(subject, "--radius-sm"));
    });

    it("uses radius-none when sharp", async () => {
      subject = await createComponent(html`<zeta-tooltip .rounded=${false}>Label</zeta-tooltip>`);

      expect(getComputedStyle(getContainer()).borderRadius).to.equal(getCssVarValue(subject, "--radius-none"));
    });

    it("applies a drop shadow", () => {
      expect(getComputedStyle(getContainer()).boxShadow).to.not.equal("none");
    });

    ["top", "bottom", "left", "right"].forEach(point => {
      it(`places the pointer on the ${point} edge when point is ${point}`, async () => {
        subject = await createComponent(html`<zeta-tooltip point=${point}>Label</zeta-tooltip>`);
        const bubble = getContainer().getBoundingClientRect();
        const arrow = getPoint().getBoundingClientRect();
        const arrowCentre = { x: arrow.left + arrow.width / 2, y: arrow.top + arrow.height / 2 };

        switch (point) {
          case "bottom":
            expect(arrowCentre.y).to.be.greaterThan(bubble.bottom);
            break;
          case "top":
            expect(arrowCentre.y).to.be.lessThan(bubble.top);
            break;
          case "left":
            expect(arrowCentre.x).to.be.lessThan(bubble.left);
            break;
          case "right":
            expect(arrowCentre.x).to.be.greaterThan(bubble.right);
            break;
        }
      });
    });

    it("animates in with the smooth animation", () => {
      const style = getComputedStyle(getContainer());

      expect(style.animationName).to.equal("tooltip-enter");
      expect(style.animationDuration).to.equal("0.25s");
    });
  });

  describe("Interaction", () => {
    it("does not fire input or change events", async () => {
      let fired = false;
      subject.addEventListener("input", () => (fired = true));
      subject.addEventListener("change", () => (fired = true));
      subject.point = "top";
      await subject.updateComplete;

      expect(fired).to.be.false;
    });
  });
});
