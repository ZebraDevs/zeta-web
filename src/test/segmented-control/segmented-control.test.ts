import { html } from "lit";
import { fixture, expect, oneEvent, aTimeout } from "@open-wc/testing";
import type { ZetaSegmentedControl } from "../../components/segmented-control/segmented-control";
import type { ZetaSegmentedItem } from "../../components/segmented-control/segmented-item";
import "../../components/segmented-control/segmented-control.js";
import "../../components/icon/icon.js";
import "../../index.css";
import { contrastTest } from "../accessibility-utils/accessibility-test-runner.js";
import { disableShadowDOMTransitions, getCssVarColorValue, getCssVarPxValue, KeyboardActions } from "../utils";

const createControl = (attrs: { flavor?: string; shape?: string } = {}) =>
  fixture<ZetaSegmentedControl>(html`
    <zeta-segmented-control aria-label="Options" flavor=${attrs.flavor ?? "default"} shape=${attrs.shape ?? "rounded"}>
      <zeta-segmented-item>Item 1</zeta-segmented-item>
      <zeta-segmented-item>Item 2</zeta-segmented-item>
      <zeta-segmented-item>Item 3</zeta-segmented-item>
    </zeta-segmented-control>
  `);

const track = (element: ZetaSegmentedControl) => element.shadowRoot!.firstElementChild as HTMLElement;
const segments = (element: ZetaSegmentedControl) => Array.from(element.items);
const itemBox = (item: ZetaSegmentedItem) => item.shadowRoot!.firstElementChild as HTMLElement;
/** Waits for the delayed `active` state to be applied after selection. */
const settle = () => aTimeout(250);

describe("zeta-segmented-control", () => {
  describe("Accessibility", () => {
    it("is accessible", async () => {
      const element = await createControl();
      await expect(element).to.be.accessible();
    });

    it("is accessible with the inverse flavor", async () => {
      const element = await createControl({ flavor: "inverse" });
      await expect(element).to.be.accessible();
    });

    it("has only the active segment as a tab stop", async () => {
      const element = await createControl();
      const items = segments(element);

      expect(items.map(item => item.tabIndex)).to.deep.equal([0, -1, -1]);

      items[2].click();
      await settle();

      expect(items.map(item => item.tabIndex)).to.deep.equal([-1, -1, 0]);
    });

    ["default", "inverse"].forEach(flavor => {
      it(`has sufficient contrast for the ${flavor} flavor`, async () => {
        const element = await createControl({ flavor });
        const [active, inactive] = segments(element);
        // Colors transition, so they must be settled when the theme changes.
        disableShadowDOMTransitions(active);
        disableShadowDOMTransitions(inactive);

        await contrastTest(`Segmented control ${flavor} active`, itemBox(active), itemBox(active));
        await contrastTest(`Segmented control ${flavor} inactive`, itemBox(inactive), track(element));
      });
    });
  });

  describe("Content", () => {
    it("renders the segmented control with the correct number of items", async () => {
      const items = [
        html`<zeta-segmented-item>Item 1</zeta-segmented-item>`,
        html`<zeta-segmented-item>Item 2</zeta-segmented-item>`,
        html`<zeta-segmented-item>Item 3</zeta-segmented-item>`
      ];
      const element: ZetaSegmentedControl = await fixture(html`<zeta-segmented-control>${items}</zeta-segmented-control>`);

      await expect(element.items.length).to.equal(3);
    });

    it("sets the first item as active by default", async () => {
      const items = [
        html`<zeta-segmented-item>Item 1</zeta-segmented-item>`,
        html`<zeta-segmented-item>Item 2</zeta-segmented-item>`,
        html`<zeta-segmented-item>Item 3</zeta-segmented-item>`
      ];
      const element: ZetaSegmentedControl = await fixture(html`<zeta-segmented-control>${items}</zeta-segmented-control>`);

      await expect(element.activeItem).to.equal(element.items[0]);
      expect(segments(element)[0].active).to.be.true;
    });

    it("only keeps one item active when several are marked active", async () => {
      const element: ZetaSegmentedControl = await fixture(html`
        <zeta-segmented-control>
          <zeta-segmented-item active>Item 1</zeta-segmented-item>
          <zeta-segmented-item active>Item 2</zeta-segmented-item>
          <zeta-segmented-item>Item 3</zeta-segmented-item>
        </zeta-segmented-control>
      `);

      expect(segments(element).map(item => item.active)).to.deep.equal([false, true, false]);
    });

    it("hides any slotted elements that aren't zeta-segmented-item", async () => {
      const items = [
        html`<zeta-segmented-item>Item 1</zeta-segmented-item>`,
        html`<div id="unwanted">Item 2</div>`,
        html`<zeta-segmented-item>Item 3</zeta-segmented-item>`
      ];
      const element: ZetaSegmentedControl = await fixture(html`<zeta-segmented-control>${items}</zeta-segmented-control>`);

      const slot = element.shadowRoot?.getElementById("content-slot") as HTMLSlotElement;
      const unwantedItem = slot.assignedElements().find(el => el.id === "unwanted") as HTMLDivElement;

      await expect(window.getComputedStyle(unwantedItem).display).to.equal("none");
    });
  });

  describe("Dimensions", () => {
    it("has padding and gaps from tokens", async () => {
      const element = await createControl();
      const styles = getComputedStyle(track(element));

      expect(parseFloat(styles.paddingLeft)).to.equal(getCssVarPxValue(element, "--space-2xs"));
      expect(parseFloat(styles.paddingTop)).to.equal(getCssVarPxValue(element, "--space-2xs"));
      expect(parseFloat(styles.columnGap)).to.equal(getCssVarPxValue(element, "--space-2xs"));
    });

    it("is 44px tall by default, and 46px with the inverse border", async () => {
      const defaultControl = await createControl();
      const inverseControl = await createControl({ flavor: "inverse" });

      expect(defaultControl.getBoundingClientRect().height).to.equal(44);
      expect(getComputedStyle(track(defaultControl)).borderTopWidth).to.equal("0px");
      expect(inverseControl.getBoundingClientRect().height).to.equal(46);
      expect(parseFloat(getComputedStyle(track(inverseControl)).borderTopWidth)).to.equal(getCssVarPxValue(inverseControl, "--stroke-thin"));
      expect(getComputedStyle(track(inverseControl)).borderTopColor).to.equal(getCssVarColorValue(inverseControl, "--border-default"));
    });

    ["default", "inverse"].forEach(flavor => {
      it(`positions the indicator over the active item for the ${flavor} flavor`, async () => {
        const element = await createControl({ flavor });
        const items = segments(element);
        await aTimeout(300);

        const expectAligned = (item: ZetaSegmentedItem) => {
          const indicator = element.indicator.getBoundingClientRect();
          const target = item.getBoundingClientRect();
          expect(indicator.left).to.be.closeTo(target.left, 0.5);
          expect(indicator.top).to.be.closeTo(target.top, 0.5);
          expect(indicator.width).to.be.closeTo(target.width, 0.5);
          expect(indicator.height).to.be.closeTo(target.height, 0.5);
        };

        expectAligned(items[0]);

        items[2].click();
        await aTimeout(300);
        expectAligned(items[2]);
      });
    });

    it("uses larger left padding when an item has only text than when it has an icon and text", async () => {
      const element: ZetaSegmentedControl = await fixture(html`
        <zeta-segmented-control>
          <zeta-segmented-item>Text</zeta-segmented-item>
          <zeta-segmented-item><zeta-icon>star</zeta-icon>Both</zeta-segmented-item>
        </zeta-segmented-control>
      `);
      await aTimeout(0);
      const [text, both] = segments(element);
      await Promise.all([text.updateComplete, both.updateComplete]);

      expect(parseFloat(getComputedStyle(itemBox(text)).paddingLeft)).to.equal(getCssVarPxValue(element, "--space-lg"));
      expect(parseFloat(getComputedStyle(itemBox(both)).paddingLeft)).to.equal(getCssVarPxValue(element, "--space-md"));
    });
  });

  describe("Styling", () => {
    it("uses the default flavor tokens", async () => {
      const element = await createControl();
      const [active] = segments(element);
      disableShadowDOMTransitions(active);

      expect(getComputedStyle(track(element)).backgroundColor).to.equal(getCssVarColorValue(element, "--interactive-neutral-background-pressed"));
      expect(getComputedStyle(itemBox(active)).backgroundColor).to.equal(getCssVarColorValue(element, "--interactive-neutral-background-focused"));
      expect(getComputedStyle(itemBox(active)).color).to.equal(getCssVarColorValue(element, "--foreground-primary"));
      expect(getComputedStyle(itemBox(segments(element)[1])).color).to.equal(getCssVarColorValue(element, "--foreground-secondary"));
    });

    it("uses the inverse flavor tokens", async () => {
      const element = await createControl({ flavor: "inverse" });
      const [active] = segments(element);
      disableShadowDOMTransitions(active);

      expect(getComputedStyle(track(element)).backgroundColor).to.equal(getCssVarColorValue(element, "--interactive-neutral-background-default"));
      expect(getComputedStyle(itemBox(active)).backgroundColor).to.equal(getCssVarColorValue(element, "--interactive-inverse-background-focused"));
      expect(getComputedStyle(itemBox(active)).color).to.equal(getCssVarColorValue(element, "--foreground-inverse"));
    });

    [
      { shape: "rounded", token: "--radius-element-sm" },
      { shape: "sharp", token: "--radius-none" },
      { shape: "full", token: "--radius-pill" }
    ].forEach(({ shape, token }) => {
      it(`applies the ${shape} shape to the track, indicator and segments`, async () => {
        const element = await createControl({ shape });
        const expected = getCssVarPxValue(element, token);

        expect(parseFloat(getComputedStyle(track(element)).borderTopLeftRadius)).to.equal(expected);
        expect(parseFloat(getComputedStyle(element.indicator).borderTopLeftRadius)).to.equal(expected);
        segments(element).forEach(item => {
          expect(item.shape).to.equal(shape);
          expect(parseFloat(getComputedStyle(itemBox(item)).borderTopLeftRadius)).to.equal(expected);
        });
      });
    });

    it("still supports the deprecated rounded property", async () => {
      const element = await createControl();
      element.rounded = false;
      await element.updateComplete;

      expect(element.shape).to.equal("sharp");
      expect(getComputedStyle(track(element)).borderTopLeftRadius).to.equal("0px");

      element.rounded = true;
      await element.updateComplete;

      expect(element.shape).to.equal("rounded");
      expect(parseFloat(getComputedStyle(track(element)).borderTopLeftRadius)).to.equal(getCssVarPxValue(element, "--radius-element-sm"));
    });

    it('treats the markup attribute rounded="false" as sharp, on the control and its items', async () => {
      // A plain string, as server-rendered HTML or React 18 would produce it.
      const element = await fixture<ZetaSegmentedControl>(
        `<zeta-segmented-control rounded="false"><zeta-segmented-item>Item 1</zeta-segmented-item><zeta-segmented-item>Item 2</zeta-segmented-item></zeta-segmented-control>`
      );

      expect(element.rounded).to.be.false;
      expect(element.shape).to.equal("sharp");
      expect(getComputedStyle(track(element)).borderTopLeftRadius).to.equal("0px");
      segments(element).forEach(item => {
        expect(item.shape).to.equal("sharp");
        expect(getComputedStyle(itemBox(item)).borderTopLeftRadius).to.equal("0px");
      });
    });
  });

  describe("Interaction", () => {
    it("updates the active item when a different item is clicked", async () => {
      const element = await createControl();

      const item2 = element.items[1];
      item2.click();

      await expect(element.activeItem).to.equal(item2);
      await settle();
      expect(segments(element).map(item => item.active)).to.deep.equal([false, true, false]);
    });

    it("never leaves two items active when clicked in quick succession", async () => {
      const element = await createControl();
      const items = segments(element);

      items[1].click();
      items[2].click();
      await settle();

      expect(items.map(item => item.active)).to.deep.equal([false, false, true]);
    });

    it("fires a bubbling, composed change event when the selection changes", async () => {
      const element = await createControl();
      const listener = oneEvent(element, "change");

      element.items[1].click();
      const event = await listener;

      expect(event.bubbles).to.be.true;
      expect(event.composed).to.be.true;
    });

    it("does not fire change when the active item is clicked again, or for programmatic changes", async () => {
      const element = await createControl();
      let changes = 0;
      element.addEventListener("change", () => changes++);

      element.items[0].click();
      segments(element)[1].active = true;
      await element.updateComplete;

      expect(changes).to.equal(0);
    });

    it("moves selection with the arrow keys, wrapping at the ends", async () => {
      const element = await createControl();
      const items = segments(element);

      items[0].focus();
      await KeyboardActions.press("ArrowRight");
      expect(element.activeItem).to.equal(items[1]);
      expect(document.activeElement).to.equal(items[1]);

      await KeyboardActions.press("ArrowDown");
      expect(element.activeItem).to.equal(items[2]);

      await KeyboardActions.press("ArrowRight");
      expect(element.activeItem).to.equal(items[0]);

      await KeyboardActions.press("ArrowLeft");
      expect(element.activeItem).to.equal(items[2]);

      await KeyboardActions.press("ArrowUp");
      expect(element.activeItem).to.equal(items[1]);
    });

    it("selects the first and last items with Home and End", async () => {
      const element = await createControl();
      const items = segments(element);

      items[0].focus();
      await KeyboardActions.press("End");
      expect(element.activeItem).to.equal(items[2]);

      await KeyboardActions.press("Home");
      expect(element.activeItem).to.equal(items[0]);
    });

    it("selects the focused item with Space and Enter", async () => {
      const element = await createControl();
      const items = segments(element);

      items[1].focus();
      await KeyboardActions.press("Space");
      expect(element.activeItem).to.equal(items[1]);

      items[2].focus();
      await KeyboardActions.press("Enter");
      expect(element.activeItem).to.equal(items[2]);
    });
  });

  // describe("Golden", () => {});

  // describe("Performance", () => {});
});
