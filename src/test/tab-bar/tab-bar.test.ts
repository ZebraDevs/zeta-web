import { fixture, expect, html, elementUpdated } from "@open-wc/testing";
import { ifDefined } from "lit/directives/if-defined.js";
import type { ZetaTabBar } from "../../components/tab-bar/tab-bar.js";
import type { ZetaTabItem } from "../../components/tab-bar/tab-item/tab-item.js";
import "../../components/tab-bar/tab-bar.js";
import "../../index.css";
import { contrastTest } from "../accessibility-utils/accessibility-test-runner.js";
import { getCssVarColorValue } from "../utils.js";

describe("zeta-tab-bar", () => {
  const createBar = (flavor?: string) =>
    fixture<ZetaTabBar>(
      html`<zeta-tab-bar flavor=${ifDefined(flavor)}>
        <zeta-tab-item selected>One</zeta-tab-item>
        <zeta-tab-item>Two</zeta-tab-item>
        <zeta-tab-item disabled>Three</zeta-tab-item>
        <zeta-tab-item>Four</zeta-tab-item>
      </zeta-tab-bar>`
    );

  const press = (el: Element, key: string) => el.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, composed: true, cancelable: true }));

  describe("Accessibility", () => {
    it("is a horizontal tablist", async () => {
      const subject = await createBar();
      const internals = (subject as unknown as { internals: ElementInternals }).internals;
      expect(internals.role).to.equal("tablist");
      expect(internals.ariaOrientation).to.equal("horizontal");
    });

    it("meets accessibility requirements", async () => {
      // Disabled controls are exempt from WCAG contrast requirements, so the disabled tab is left out of the axe run.
      const subject = await fixture<ZetaTabBar>(
        html`<zeta-tab-bar>
          <zeta-tab-item selected>One</zeta-tab-item>
          <zeta-tab-item>Two</zeta-tab-item>
        </zeta-tab-bar>`
      );
      await expect(subject).to.be.accessible();
    });

    it("keeps enabled tabs in the tab order and disabled tabs out of it", async () => {
      const subject = await createBar();
      const tabs = [...subject.querySelectorAll<ZetaTabItem>("zeta-tab-item")];
      expect(tabs.map(tab => tab.tabIndex)).to.deep.equal([0, 0, -1, 0]);
    });

    it("meets text contrast requirements", async () => {
      const subject = await createBar();
      await contrastTest("Tab bar", subject.querySelector("zeta-tab-item")!, subject);
    });
  });

  describe("Content", () => {
    it("renders the slotted tabs", async () => {
      const subject = await createBar();
      const slot = subject.shadowRoot!.querySelector("slot")!;
      expect(slot.assignedElements().length).to.equal(4);
    });
  });

  describe("Dimensions", () => {
    it("full-width tabs divide the row evenly", async () => {
      const subject = await createBar("full-width");
      const widths = [...subject.querySelectorAll("zeta-tab-item")].map(tab => Math.round(tab.getBoundingClientRect().width));
      expect(new Set(widths).size).to.equal(1);
      expect(subject.getBoundingClientRect().width).to.be.closeTo(widths[0] * 4, 4);
    });

    it("condensed tabs hug their content", async () => {
      const subject = await createBar("condensed");
      const tabs = [...subject.querySelectorAll("zeta-tab-item")];
      const total = tabs.reduce((sum, tab) => sum + tab.getBoundingClientRect().width, 0);
      expect(subject.getBoundingClientRect().width).to.be.closeTo(total, 1);
      expect(subject.getBoundingClientRect().width).to.be.lessThan(document.body.getBoundingClientRect().width);
    });
  });

  describe("Styling", () => {
    it("uses the section surface", async () => {
      const subject = await createBar();
      expect(getComputedStyle(subject).backgroundColor).to.equal(getCssVarColorValue(subject, "--surface-section"));
    });

    it("reflects the flavor attribute", async () => {
      const subject = await createBar();
      subject.flavor = "condensed";
      await elementUpdated(subject);
      expect(subject.getAttribute("flavor")).to.equal("condensed");
    });
  });

  describe("Interaction", () => {
    it("moves focus to the next and previous enabled tab with the arrow keys, skipping disabled tabs", async () => {
      const subject = await createBar();
      const [one, two, , four] = subject.querySelectorAll<ZetaTabItem>("zeta-tab-item");
      one.focus();
      press(one, "ArrowRight");
      expect(document.activeElement?.textContent).to.equal("Two");
      press(two, "ArrowRight");
      expect(document.activeElement?.textContent).to.equal("Four");
      press(four, "ArrowLeft");
      expect(document.activeElement?.textContent).to.equal("Two");
    });

    it("wraps around at either end", async () => {
      const subject = await createBar();
      const [one, , , four] = subject.querySelectorAll<ZetaTabItem>("zeta-tab-item");
      one.focus();
      press(one, "ArrowLeft");
      expect(document.activeElement?.textContent).to.equal("Four");
      press(four, "ArrowRight");
      expect(document.activeElement?.textContent).to.equal("One");
    });

    it("moves focus to the first and last tab with Home and End", async () => {
      const subject = await createBar();
      const [, two, , four] = subject.querySelectorAll<ZetaTabItem>("zeta-tab-item");
      two.focus();
      press(two, "End");
      expect(document.activeElement?.textContent).to.equal("Four");
      press(four, "Home");
      expect(document.activeElement?.textContent).to.equal("One");
    });

    it("ignores other keys", async () => {
      const subject = await createBar();
      const [one] = subject.querySelectorAll<ZetaTabItem>("zeta-tab-item");
      one.focus();
      const notPrevented = press(one, "a");
      expect(notPrevented).to.equal(true);
      expect(document.activeElement?.textContent).to.equal("One");
    });
  });
});
