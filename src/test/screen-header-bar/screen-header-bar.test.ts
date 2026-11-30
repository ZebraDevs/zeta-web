import { fixture, html, expect, elementUpdated } from "@open-wc/testing";
import type { ZetaScreenHeaderBar } from "../../components/screen-header-bar/screen-header-bar.js";
import "../../components/screen-header-bar/screen-header-bar.js";
import "../../components/button/button.js";
import "../../index.css";
import { contrastTest } from "../accessibility-utils/accessibility-test-runner.js";
import { getCssVarPxValue, KeyboardActions } from "../utils.js";

describe("zeta-screen-header-bar", () => {
  let wrapper: HTMLElement;
  let subject: ZetaScreenHeaderBar;

  beforeEach(async () => {
    // The bar is transparent, so give it the page surface that it sits on in an app.
    wrapper = await fixture<HTMLElement>(
      html`<div style="width: 474px; background-color: var(--surface-page)">
        <zeta-screen-header-bar title="Add Subscribers"><zeta-button>Save</zeta-button></zeta-screen-header-bar>
      </div>`
    );
    subject = wrapper.querySelector<ZetaScreenHeaderBar>("zeta-screen-header-bar")!;
  });

  const back = () => subject.shadowRoot!.querySelector<HTMLElement>("[part=back-button]");
  const root = () => subject.shadowRoot!.querySelector<HTMLElement>("[part=root]")!;
  const title = () => subject.shadowRoot!.querySelector<HTMLElement>("[part=title]")!;
  const offsetFromHost = (el: Element) => {
    const a = el.getBoundingClientRect();
    const h = subject.getBoundingClientRect();
    return { x: a.x - h.x, y: a.y - h.y, width: a.width, height: a.height };
  };

  describe("Accessibility", () => {
    it("meets accessibility requirements", async () => {
      await expect(subject).to.be.accessible();
      await expect(subject).shadowDom.to.be.accessible();
    });

    it("has proper contrast for the title", async () => {
      await contrastTest("Screen Header Bar title", title(), wrapper);
    });

    it("renders the title as a heading", () => {
      expect(title().tagName).to.equal("H1");
      expect(title().textContent).to.equal("Add Subscribers");
    });

    it("gives the back button an accessible name", async () => {
      expect(back()!.getAttribute("aria-label")).to.equal("Back");
      subject.backLabel = "Go back";
      await elementUpdated(subject);
      expect(back()!.getAttribute("aria-label")).to.equal("Go back");
    });
  });

  describe("Content", () => {
    it("shows the back button by default", () => {
      expect(back()).to.exist;
    });

    it("hides the back button when showLeadingIcon is false", async () => {
      subject.showLeadingIcon = false;
      await elementUpdated(subject);
      expect(back()).to.be.null;
    });

    it("renders slotted action content", () => {
      const slot = subject.shadowRoot!.querySelector("slot")!;
      expect(slot.assignedElements()[0].tagName).to.equal("ZETA-BUTTON");
    });
  });

  describe("Styling", () => {
    it("sets the back button shape from rounded", async () => {
      expect(back()!.getAttribute("shape")).to.equal("rounded");
      subject.rounded = false;
      await elementUpdated(subject);
      expect(back()!.getAttribute("shape")).to.equal("sharp");
    });

    it("does not round the bar", () => {
      expect(getComputedStyle(root()).borderRadius).to.equal("0px");
    });

    it("leaves the bar transparent", () => {
      expect(getComputedStyle(root()).backgroundColor).to.equal("rgba(12, 13, 14, 0)");
    });

    it("gives the back button a transparent (ghost) background", () => {
      const button = back()!.shadowRoot!.querySelector("button")!;
      expect(getComputedStyle(button).backgroundColor).to.equal("rgba(12, 13, 14, 0)");
    });

    it("uses the title/large type style in foreground/primary", () => {
      const cs = getComputedStyle(title());
      expect(cs.fontSize).to.equal("20px");
      expect(cs.lineHeight).to.equal("24px");
      expect(cs.fontWeight).to.equal("500");
      expect(cs.color).to.equal("rgb(12, 13, 14)");
    });
  });

  describe("Dimensions", () => {
    it("uses the specified padding and gap", () => {
      const cs = getComputedStyle(root());
      expect(parseFloat(cs.paddingTop)).to.equal(getCssVarPxValue(root(), "--space-md"));
      expect(parseFloat(cs.paddingRight)).to.equal(getCssVarPxValue(root(), "--space-md"));
      expect(parseFloat(cs.paddingBottom)).to.equal(getCssVarPxValue(root(), "--space-md"));
      expect(parseFloat(cs.paddingLeft)).to.equal(getCssVarPxValue(root(), "--space-sm"));
      expect(parseFloat(cs.columnGap)).to.equal(getCssVarPxValue(root(), "--space-2xs"));
    });

    it("is 64px tall", () => {
      expect(subject.getBoundingClientRect().height).to.equal(64);
    });

    it("has a 40px back button with a 20px icon", () => {
      const { x, y, width, height } = offsetFromHost(back()!);
      expect([x, y, width, height]).to.deep.equal([8, 12, 40, 40]);
      const icon = offsetFromHost(back()!.shadowRoot!.querySelector("zeta-icon")!);
      expect([icon.width, icon.height]).to.deep.equal([20, 20]);
    });

    it("offsets the title by the back button, gap and gutter", () => {
      expect(offsetFromHost(title()).x).to.equal(8 + 40 + 4 + 16);
    });

    it("keeps the action 12px from the trailing edge", () => {
      const action = offsetFromHost(subject.querySelector("zeta-button")!);
      expect(action.x + action.width).to.equal(474 - 12);
      expect(action.height).to.equal(40);
    });
  });

  describe("Interaction", () => {
    it("fires back, bubbling and composed, when the back button is clicked", () => {
      let event: Event | undefined;
      document.addEventListener("back", e => (event = e), { once: true });
      back()!.click();
      expect(event).to.exist;
      expect(event!.bubbles).to.be.true;
      expect(event!.composed).to.be.true;
      expect(event!.target).to.equal(subject);
    });

    it("fires back from the keyboard", async () => {
      let count = 0;
      subject.addEventListener("back", () => count++);
      subject.focus();
      await KeyboardActions.press("Enter");
      expect(count).to.equal(1);
    });

    it("delegates focus to the back button", () => {
      subject.focus();
      expect(subject.shadowRoot!.activeElement).to.equal(back());
    });
  });

  // describe("Golden", () => {});
  // describe("Performance", () => {});
});
