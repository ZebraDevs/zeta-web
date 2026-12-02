import { fixture, expect, html, elementUpdated } from "@open-wc/testing";
import type { ZetaTabItem } from "../../components/tab-bar/tab-item/tab-item.js";
import "../../components/tab-bar/tab-item/tab-item.js";
import "../../index.css";
import { getCssVarColorValue, getCssVarPxValue } from "../utils.js";

describe("zeta-tab-item", () => {
  const createItem = () => fixture<ZetaTabItem>(html`<zeta-tab-item>Label</zeta-tab-item>`);
  const internalsOf = (el: ZetaTabItem) => (el as unknown as { internals: ElementInternals }).internals;

  const press = (el: Element, key: string) => el.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, composed: true, cancelable: true }));

  describe("Accessibility", () => {
    it("has no accessibility violations", async () => {
      const subject = await createItem();
      await expect(subject).shadowDom.to.be.accessible();
    });

    it("has the tab role", async () => {
      const subject = await createItem();
      expect(internalsOf(subject).role).to.equal("tab");
    });

    it("exposes aria-selected for selected and active", async () => {
      const subject = await createItem();
      expect(internalsOf(subject).ariaSelected).to.equal("false");
      subject.selected = true;
      await elementUpdated(subject);
      expect(internalsOf(subject).ariaSelected).to.equal("true");
      subject.selected = false;
      subject.active = true;
      await elementUpdated(subject);
      expect(internalsOf(subject).ariaSelected).to.equal("true");
      subject.active = false;
      await elementUpdated(subject);
      expect(internalsOf(subject).ariaSelected).to.equal("false");
    });

    it("exposes aria-disabled", async () => {
      const subject = await createItem();
      subject.disabled = true;
      await elementUpdated(subject);
      expect(internalsOf(subject).ariaDisabled).to.equal("true");
    });
  });

  describe("Content", () => {
    it("shows no badge by default", async () => {
      const subject = await createItem();
      expect(subject.shadowRoot!.querySelector("zeta-notification-indicator")).to.equal(null);
    });

    it("shows a dot badge when badge is set", async () => {
      const subject = await createItem();
      subject.badge = true;
      await elementUpdated(subject);
      const indicator = subject.shadowRoot!.querySelector("zeta-notification-indicator");
      expect(indicator).to.not.equal(null);
      expect(indicator!.getAttribute("size")).to.equal("small");
    });
  });

  describe("Styling", () => {
    it("rests on the ghost surface with a secondary label and transparent underline", async () => {
      const subject = await createItem();
      const styles = getComputedStyle(subject);
      expect(styles.color).to.equal(getCssVarColorValue(subject, "--foreground-secondary"));
      expect(styles.borderBottomColor).to.equal(getCssVarColorValue(subject, "--border-transparent"));
      expect(parseFloat(styles.borderBottomWidth)).to.equal(getCssVarPxValue(subject, "--stroke-thick"));
    });

    it("uses the gutter and md spacing tokens", async () => {
      const subject = await createItem();
      const styles = getComputedStyle(subject);
      expect(parseFloat(styles.paddingLeft)).to.equal(getCssVarPxValue(subject, "--space-gutter"));
      expect(parseFloat(styles.paddingTop)).to.equal(getCssVarPxValue(subject, "--space-md"));
    });

    ["selected", "active"].forEach(prop => {
      it(`${prop} shows the primary underline and darkens the label`, async () => {
        const subject = await createItem();
        subject.toggleAttribute(prop, true);
        await elementUpdated(subject);
        const styles = getComputedStyle(subject);
        expect(styles.borderBottomColor).to.equal(getCssVarColorValue(subject, "--interactive-primary-border-default"));
        expect(styles.color).to.equal(getCssVarColorValue(subject, "--interactive-neutral-foreground-default"));
      });
    });

    it("disabled uses the disabled label colour", async () => {
      const subject = await createItem();
      subject.disabled = true;
      await elementUpdated(subject);
      expect(getComputedStyle(subject).color).to.equal(getCssVarColorValue(subject, "--interactive-neutral-foreground-disabled"));
    });
  });

  describe("Interaction", () => {
    it("clicks on Enter and Space", async () => {
      const subject = await createItem();
      let clicks = 0;
      subject.addEventListener("click", () => clicks++);
      press(subject, "Enter");
      press(subject, " ");
      expect(clicks).to.equal(2);
    });

    it("does not click on other keys", async () => {
      const subject = await createItem();
      let clicks = 0;
      subject.addEventListener("click", () => clicks++);
      press(subject, "a");
      expect(clicks).to.equal(0);
    });

    it("does not click on Enter when disabled", async () => {
      const subject = await createItem();
      subject.disabled = true;
      await elementUpdated(subject);
      let clicks = 0;
      subject.addEventListener("click", () => clicks++);
      press(subject, "Enter");
      expect(clicks).to.equal(0);
    });
  });
});
