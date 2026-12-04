import { expect, fixture, html, unsafeStatic } from "@open-wc/testing";
import type { ZetaNavigationBar } from "../../components/navigation-bar/navigation-bar.js";
import type { ZetaGridMenuItem } from "../../components/grid-menu-item/grid-menu-item.js";
import "../../components/grid-menu-item/grid-menu-item.js";
import "../../components/navigation-bar/navigation-bar.js";
import "../../components/badges/indicators/indicators.js";
import "../../components/button/button.js";
import "../../index.css";
import { getCssVarColorValue, getCssVarPxValue } from "../utils.js";

describe("zeta-navigation-bar", () => {
  const label = "Label";
  const icon = "star";
  const badgeValue = "2";

  let subject: ZetaNavigationBar;

  const createComponent = (
    template = `<zeta-navigation-bar>
      <zeta-grid-menu-item icon=${icon} label=${label}>
      <zeta-notification-indicator value=${badgeValue}></zeta-notification-indicator>
    </zeta-grid-menu-item>
    <zeta-grid-menu-item icon=${icon} label=${label}>
      <zeta-notification-indicator value=${badgeValue}></zeta-notification-indicator>
    </zeta-grid-menu-item>
    <zeta-grid-menu-item icon=${icon} label=${label}>
      <zeta-notification-indicator value=${badgeValue}></zeta-notification-indicator>
    </zeta-grid-menu-item>
    </zeta-navigation-bar>`
  ) => {
    // prettier-ignore
    return fixture<ZetaNavigationBar>(html`${unsafeStatic(template)}`);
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
    it("renders the correct number of navigation bar items", async () => {
      const items = subject.querySelectorAll("zeta-grid-menu-item");
      await expect(items.length).to.equal(3);
    });

    it("renders the correct label and icon for each navigation bar item", async () => {
      const items = subject.querySelectorAll("zeta-grid-menu-item");
      await Promise.all(
        Array.from(items).map(async item => {
          const itemLabel = item.getAttribute("label");
          const itemIcon = item.getAttribute("icon");
          await expect(itemLabel).to.equal(label);
          await expect(itemIcon).to.equal(icon);
        })
      );
    });

    it("renders the correct badge content for each navigation bar item", async () => {
      const badges = subject.querySelectorAll("zeta-notification-indicator");
      await Promise.all(
        Array.from(badges).map(async badge => {
          await expect(badge.getAttribute("value")).to.equal(badgeValue);
        })
      );
    });

    it("updates badge content when the value changes", async () => {
      const newBadgeValue = "5";
      const badges = subject.querySelectorAll("zeta-notification-indicator");
      await Promise.all(
        Array.from(badges).map(async badge => {
          badge.setAttribute("value", newBadgeValue);
          await badge.updateComplete;
          await expect(badge.value?.toString()).to.equal(newBadgeValue);
        })
      );
    });

    it("renders the divider only when spacer and showDivider are both set", async () => {
      const divider = () => subject.shadowRoot!.querySelector(".divider");
      subject.showDivider = true;
      await subject.updateComplete;
      await expect(divider()).to.equal(null);

      subject.spacer = true;
      await subject.updateComplete;
      await expect(divider()).to.not.equal(null);
    });

    it("renders the right slot only when spacer is set", async () => {
      const rightSlot = () => subject.shadowRoot!.querySelector('slot[name="right"]');
      await expect(rightSlot()).to.equal(null);

      subject.spacer = true;
      await subject.updateComplete;
      await expect(rightSlot()).to.not.equal(null);
    });

    it("renders the action slot only when showActionSlot is set", async () => {
      const actionSlot = () => subject.shadowRoot!.querySelector('slot[name="action"]');
      await expect(actionSlot()).to.equal(null);

      subject.showActionSlot = true;
      await subject.updateComplete;
      await expect(actionSlot()).to.not.equal(null);
    });
  });

  describe("Dimensions", () => {
    it("spreads items edge to edge at their natural width when shrinkItems is off", () => {
      const bar = subject.getBoundingClientRect();
      const items = Array.from(subject.querySelectorAll("zeta-grid-menu-item")).map(item => item.getBoundingClientRect());
      expect(items[0].left).to.be.closeTo(bar.left, 1);
      expect(items[items.length - 1].right).to.be.closeTo(bar.right, 1);
    });

    it("keeps shrink items together at the start of the bar when there is no spacer", async () => {
      subject.shrinkItems = true;
      await subject.updateComplete;
      const [first, second] = Array.from(subject.querySelectorAll("zeta-grid-menu-item")).map(item => item.getBoundingClientRect());
      expect(first.left).to.be.closeTo(subject.getBoundingClientRect().left, 1);
      expect(second.left).to.be.closeTo(first.right, 1);
    });

    it("pins the action slot to the end of the bar without a spacer", async () => {
      subject.shrinkItems = true;
      subject.showActionSlot = true;
      await subject.updateComplete;
      const action = subject.shadowRoot!.querySelector(".action")!.getBoundingClientRect();
      expect(action.right).to.be.closeTo(subject.getBoundingClientRect().right, 1);
    });

    it("insets the action slot only on its leading edge", async () => {
      subject.showActionSlot = true;
      await subject.updateComplete;
      const action = getComputedStyle(subject.shadowRoot!.querySelector(".action")!);
      expect(parseFloat(action.paddingLeft)).to.equal(getCssVarPxValue(subject, "--space-lg"));
      expect(parseFloat(action.paddingRight)).to.equal(0);
    });
  });

  describe("Styling", () => {
    it("draws its top border with the border token, outside the bar's bounds", async () => {
      const topBorder = getComputedStyle(subject, "::before");
      await expect(parseFloat(topBorder.height)).to.equal(getCssVarPxValue(subject, "--stroke-thin"));
      await expect(topBorder.backgroundColor).to.equal(getCssVarColorValue(subject, "--border-default"));
    });
  });

  // describe("Interaction", () => {});

  // describe("Golden", () => {});

  // describe("Performance", () => {});
});

describe("zeta-navigation-bar spacer", () => {
  const label = "Label";
  const icon = "star";
  const badgeValue = "2";

  let subject: ZetaNavigationBar;

  const createComponent = (
    template = `<zeta-navigation-bar shrinkItems>
      <zeta-grid-menu-item icon=${icon} label=${label}>
      <zeta-notification-indicator value=${badgeValue}></zeta-notification-indicator>
    </zeta-grid-menu-item>
    <div class="spacer"></div>
    <zeta-grid-menu-item icon=${icon} label=${label}>
      <zeta-notification-indicator value=${badgeValue}></zeta-notification-indicator>
    </zeta-grid-menu-item>
    </zeta-navigation-bar>`
  ) => {
    // prettier-ignore
    return fixture<ZetaNavigationBar>(html`${unsafeStatic(template)}`);
  };

  beforeEach(async () => {
    subject = await createComponent();
  });

  // describe("Accessibility", () => {});

  // describe("Content", () => {});

  describe("Dimensions", () => {
    it("still pushes items apart with the legacy spacer element", () => {
      const items = subject.querySelectorAll("zeta-grid-menu-item");
      const bar = subject.getBoundingClientRect();
      expect(items[0].getBoundingClientRect().left).to.be.closeTo(bar.left, 1);
      expect(items[1].getBoundingClientRect().right).to.be.closeTo(bar.right, 1);
    });

    it("lets shrink items grow with their label", async () => {
      const item0: ZetaGridMenuItem = subject.querySelector("zeta-grid-menu-item")!;
      const widthBefore = item0.getBoundingClientRect().width;
      item0.append("SomethingVeryVeryLong");
      await item0.updateComplete;
      expect(item0.getBoundingClientRect().width).to.be.greaterThan(widthBefore);
    });
  });

  // describe("Styling", () => {});

  // describe("Interaction", () => {});

  // describe("Golden", () => {});

  // describe("Performance", () => {});
});

describe("zeta-navigation-bar spacer, divider and action slot", () => {
  let subject: ZetaNavigationBar;

  beforeEach(async () => {
    subject = await fixture<ZetaNavigationBar>(html`
      <zeta-navigation-bar shrinkItems spacer showDivider showActionSlot>
        <zeta-grid-menu-item>Label</zeta-grid-menu-item>
        <zeta-grid-menu-item slot="right">Label</zeta-grid-menu-item>
        <zeta-button slot="action">Button</zeta-button>
      </zeta-navigation-bar>
    `);
  });

  describe("Accessibility", () => {
    it("meets accessability requirements", async () => {
      await expect(subject).shadowDom.to.be.accessible();
    });
  });

  describe("Dimensions", () => {
    it("places the divider between the two groups", () => {
      const leftItem = subject.querySelector("zeta-grid-menu-item:not([slot])")!.getBoundingClientRect();
      const rightItem = subject.querySelector('zeta-grid-menu-item[slot="right"]')!.getBoundingClientRect();
      const divider = subject.shadowRoot!.querySelector(".divider")!.getBoundingClientRect();

      expect(divider.left).to.be.at.least(leftItem.right);
      expect(divider.right).to.be.at.most(rightItem.left);
    });

    it("insets the divider from the top and bottom of the bar", () => {
      const divider = subject.shadowRoot!.querySelector(".divider")!.getBoundingClientRect();
      expect(divider.height).to.be.closeTo(subject.getBoundingClientRect().height - 2 * getCssVarPxValue(subject, "--space-sm"), 1);
      expect(divider.width).to.equal(getCssVarPxValue(subject, "--stroke-thin"));
    });

    it("separates the action slot from the right group with a second divider", () => {
      const dividers = subject.shadowRoot!.querySelectorAll(".divider");
      const rightItem = subject.querySelector('zeta-grid-menu-item[slot="right"]')!.getBoundingClientRect();
      const action = subject.shadowRoot!.querySelector(".action")!.getBoundingClientRect();
      const secondDivider = dividers[1].getBoundingClientRect();

      expect(dividers.length).to.equal(2);
      expect(secondDivider.left).to.be.at.least(rightItem.right);
      expect(secondDivider.right).to.be.at.most(action.left);
    });

    it("pins the action slot to the end of the bar", () => {
      const action = subject.shadowRoot!.querySelector(".action")!.getBoundingClientRect();
      expect(action.right).to.be.closeTo(subject.getBoundingClientRect().right, 1);
    });
  });
});
