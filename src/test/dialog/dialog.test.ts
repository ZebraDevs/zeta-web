import { assert, fixture, html, expect, unsafeStatic, elementUpdated } from "@open-wc/testing";
import { ZetaDialog, type DialogFlavor } from "../../components/dialog/dialog.js";
import "../../components/dialog/dialog.js";
import { contrastTest } from "../accessibility-utils/accessibility-test-runner.js";
import "../../index.css";
import sinon from "sinon";
import { MouseActions, getCssVarColorValue, getCssVarPxValue } from "../utils.js";

const flavors = ["default", "info", "success", "warning", "error"];
const confirmButtonFlavors = ["primary", "positive", "negative"];

describe("zeta-dialog", () => {
  let subject: ZetaDialog;
  const createComponent = (
    template = `<zeta-dialog id="dialog1" title="Dialog title" flavor="default" initialOpen>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          <zeta-icon slot="icon">block</zeta-icon>
          <zeta-button slot="confirm">Button</zeta-button>
          <zeta-button slot="cancel">Button</zeta-button>
          <zeta-button slot="other">Button</zeta-button>
        </zeta-dialog>`
  ) => {
    // prettier-ignore
    return fixture<ZetaDialog>(html`${unsafeStatic(template)}`);
  };

  beforeEach(async () => {
    subject = await createComponent();
  });

  const createFlavoredDialog = async (subject: ZetaDialog, flavor: DialogFlavor = "default") => {
    subject.remove();
    await elementUpdated(subject);
    return await createComponent(`<zeta-dialog id="dialog1" title="Dialog title" flavor=${flavor} initialOpen>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          <zeta-icon slot="icon">block</zeta-icon>
          <zeta-button slot="confirm">Button</zeta-button>
          <zeta-button slot="cancel">Button</zeta-button>
          <zeta-button slot="other">Button</zeta-button>
        </zeta-dialog>`);
  };

  describe("Accessibility", () => {
    //Remove the theme and contrast stylesheets after each test
    afterEach(() => {
      document.getElementById("theme-mode")?.remove();
      document.getElementById("contrast-mode")?.remove();
    });

    flavors.map(flavor => {
      it(`meets contrast requirements for the ${flavor} flavor`, async () => {
        subject = await createFlavoredDialog(subject, flavor as DialogFlavor);
        await elementUpdated(subject);
        // Check color contrast between text and background
        const dialogEl = subject.shadowRoot?.querySelector("dialog");
        if (dialogEl) {
          await contrastTest(`Dialog ${flavor} `, dialogEl, dialogEl);
        }
      });
      it(`meets aria requirements for the ${flavor} flavor`, async () => {
        subject = await createFlavoredDialog(subject, flavor as DialogFlavor);
        await expect(subject).to.be.accessible();
        await expect(subject).shadowDom.to.be.accessible();
      });
    });
  });

  describe("Content", () => {
    it("creates from document.createElement", function () {
      const el = document.createElement("zeta-dialog");
      assert.equal("ZETA-DIALOG", el.nodeName);
    });

    it("creates from constructor", function () {
      const el = new ZetaDialog();
      assert.equal("ZETA-DIALOG", el.nodeName);
    });

    it("changes open property on open", async () => {
      // prettier-ignore
      const el = await fixture<ZetaDialog>(html` <zeta-dialog> </zeta-dialog> `);
      await el.updateComplete;
      await el.show();
      assert.equal(el.open, true);
    });

    it("changes open property on close", async () => {
      // prettier-ignore
      const el = await fixture<ZetaDialog>(html` <zeta-dialog> </zeta-dialog> `);
      await el.show();
      await el.hide();
      assert.equal(el.open, false);
    });

    it("calls close method and sets return value", async () => {
      // prettier-ignore
      const el = await fixture<ZetaDialog>(html` <zeta-dialog> </zeta-dialog> `);
      await el.show();
      await el.hide("testing");
      assert.equal(el.returnValue, "testing");
    });

    it("closes when clicking on the barrier if closeOnBarrierClick is true", async () => {
      // prettier-ignore
      const el = await fixture<ZetaDialog>(html`<zeta-dialog .closeOnBarrierClicked=${true}></zeta-dialog>`);
      await el.showModal();
      const dialogElement = el.shadowRoot?.querySelector("dialog");
      dialogElement?.dispatchEvent(new MouseEvent("click", { bubbles: true, composed: true }));
      await el.updateComplete;
      expect(el.open).to.be.false;
    });

    it("does not close when clicking on the barrier if closeOnBarrierClick is false", async () => {
      // prettier-ignore
      const el = await fixture<ZetaDialog>(html`<zeta-dialog .closeOnBarrierClicked=${false}></zeta-dialog>`);
      await el.showModal();
      const dialogElement = el.shadowRoot?.querySelector("dialog");
      dialogElement?.dispatchEvent(new MouseEvent("click", { bubbles: true, composed: true }));
      await el.updateComplete;
      expect(el.open).to.be.true;
    });

    it("renders an icon", async () => {
      const icon = subject.shadowRoot?.querySelector("zeta-icon");
      expect(icon).to.exist;
      await expect(icon?.name).to.equal("block");
    });

    it("renders the correct icon for each flavor", async () => {
      for (const flavor of flavors) {
        subject = await createFlavoredDialog(subject, flavor as DialogFlavor);
        await elementUpdated(subject);
        const icon = subject.shadowRoot?.querySelector("zeta-icon");
        const expectedIcon = flavor === "success" ? "verified" : flavor === "default" ? "block" : flavor;
        await expect(icon?.name).to.equal(expectedIcon);
      }
    });

    it("renders the title in the header slot", () => {
      const headerH1 = subject.shadowRoot?.querySelector("header h1");
      expect(headerH1).to.exist;
      expect(headerH1?.textContent).to.include("Dialog title");
    });

    it("renders the confirm button in the 'confirm' slot", () => {
      const confirmButton = subject.querySelector('zeta-button[slot="confirm"]');
      expect(confirmButton).to.exist;
      expect(confirmButton?.textContent).to.include("Button");
    });

    it("renders the cancel button in the 'cancel' slot", () => {
      const cancelButton = subject.querySelector('zeta-button[slot="cancel"]');
      expect(cancelButton).to.exist;
      expect(cancelButton?.textContent).to.include("Button");
    });

    it("renders the other button in the 'other' slot", () => {
      const otherButton = subject.querySelector('zeta-button[slot="other"]');
      expect(otherButton).to.exist;
      expect(otherButton?.textContent).to.include("Button");
    });

    it("shows the footer by default", () => {
      expect(subject.showFooter).to.be.true;
      expect(subject.shadowRoot?.querySelector("footer")).to.exist;
    });

    it("removes the footer when showFooter is false", async () => {
      subject.showFooter = false;
      await elementUpdated(subject);
      expect(subject.shadowRoot?.querySelector("footer")).to.not.exist;
    });

    it("removes the footer when the showfooter attribute is false", async () => {
      subject = await createComponent(`<zeta-dialog title="Dialog title" showfooter="false" initialOpen>Message</zeta-dialog>`);
      expect(subject.showFooter).to.be.false;
      expect(subject.shadowRoot?.querySelector("footer")).to.not.exist;
    });

    it("lays out preset buttons by default", () => {
      expect(subject.shadowRoot?.querySelector("footer")?.getAttribute("data-element-count")).to.equal("3");
    });

    it("uses the custom footer layout when left-action or right-action is slotted", async () => {
      subject = await createComponent(`<zeta-dialog title="Dialog title" initialOpen>
          Message
          <zeta-button slot="left-action">Left</zeta-button>
          <zeta-button slot="right-action">Right</zeta-button>
        </zeta-dialog>`);
      await elementUpdated(subject);
      expect(subject.shadowRoot?.querySelector("footer")?.getAttribute("data-element-count")).to.equal("custom");
      const slotted = (name: string) => subject.shadowRoot!.querySelector<HTMLSlotElement>(`slot[name="${name}"]`)!.assignedElements();
      expect(slotted("left-action")).to.have.length(1);
      expect(slotted("right-action")).to.have.length(1);
      const left = subject.querySelector("[slot='left-action']")!.getBoundingClientRect();
      const right = subject.querySelector("[slot='right-action']")!.getBoundingClientRect();
      expect(left.width).to.be.greaterThan(0);
      expect(right.left).to.be.greaterThan(left.right);
    });

    it("truncates the label when text is longer than button width", async () => {
      const headerH1 = subject.shadowRoot?.querySelector("header h1");
      expect(headerH1).to.exist;
      headerH1!.textContent = "This title is very long and should be truncated";
      await elementUpdated(subject);
      expect((headerH1 as HTMLElement).offsetWidth).to.be.lessThan((headerH1 as HTMLElement).scrollWidth);
      await expect(getComputedStyle(headerH1 as HTMLElement).textOverflow).to.equal("ellipsis");
      await expect(getComputedStyle(headerH1 as HTMLElement).overflow).to.equal("hidden");
    });
  });

  describe("Dimensions", () => {
    it("renders the correct width", async () => {
      const dialog = subject.shadowRoot?.querySelector("dialog");
      expect(dialog).to.exist;
      await expect(getComputedStyle(dialog!).width).to.equal("480px");
    });

    it("renders the correct height", async () => {
      const dialog = subject.shadowRoot?.querySelector("dialog");
      expect(dialog).to.exist;
      await expect(getComputedStyle(dialog!).height).to.equal("246px");
    });

    it("hugs the header, body and footer inside its border and padding", () => {
      const dialog = subject.shadowRoot!.querySelector("dialog")!;
      const sectionHeight = (selector: string) => subject.shadowRoot!.querySelector(selector)!.getBoundingClientRect().height;
      const padding = getCssVarPxValue(dialog, "--space-md");
      const border = getCssVarPxValue(dialog, "--stroke-thin");
      const expected = 2 * border + 2 * padding + sectionHeight("header") + sectionHeight("div[part='body']") + sectionHeight("footer");
      expect(dialog.getBoundingClientRect().height).to.be.closeTo(expected, 0.5);
    });

    it("renders a header that is the title line height plus its padding", () => {
      const header = subject.shadowRoot!.querySelector("header")!;
      const padding = getCssVarPxValue(header, "--space-md");
      const lineHeight = getCssVarPxValue(header, "--title-large-line-height");
      expect(header.getBoundingClientRect().height).to.be.closeTo(lineHeight + 2 * padding, 0.5);
    });

    it("removes the footer height when showFooter is false", async () => {
      const dialog = subject.shadowRoot!.querySelector("dialog")!;
      const footerHeight = subject.shadowRoot!.querySelector("footer")!.getBoundingClientRect().height;
      const heightWithFooter = dialog.getBoundingClientRect().height;
      subject.showFooter = false;
      await elementUpdated(subject);
      expect(dialog.getBoundingClientRect().height).to.be.closeTo(heightWithFooter - footerHeight, 0.5);
    });

    it("does not exceed the page width", async () => {
      subject.style.setProperty("--dialog-width", "5000px");
      await elementUpdated(subject);
      const dialog = subject.shadowRoot!.querySelector("dialog")!;
      expect(dialog.getBoundingClientRect().width).to.be.at.most(window.innerWidth);
    });

    it("stays the same width when the title is very long", async () => {
      const headerH1 = subject.shadowRoot?.querySelector("header h1");
      expect(headerH1).to.exist;
      const dialog = subject.shadowRoot?.querySelector("dialog");
      expect(dialog).to.exist;
      headerH1!.textContent = "This title is very long and should not change the dialog width";
      await elementUpdated(subject);
      await expect(getComputedStyle(dialog!).width).to.equal("480px");
    });

    it("stays the same width when the content is very long", async () => {
      const dialog = subject.shadowRoot?.querySelector("dialog");
      expect(dialog).to.exist;
      const body = subject.shadowRoot?.querySelector("div[part='body']");
      expect(body).to.exist;
      body!.textContent = `
      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      Nulla blandit maximus iaculis. Donec quam lacus, feugiat vel pellentesque nec, 
      pharetra eu ante. Cras ante nisi, iaculis non sapien non, gravida tempus magna. 
      Aenean in ligula convallis, ullamcorper tortor id, vehicula mi. 
      Duis sit amet lacus blandit, lacinia ligula a, tristique tortor.`;
      await elementUpdated(subject);
      await expect(getComputedStyle(dialog!).width).to.equal("480px");
    });

    it("adjusts height to fit content when the content is very long", async () => {
      const dialog = subject.shadowRoot?.querySelector("dialog");
      expect(dialog).to.exist;
      const body = subject.shadowRoot?.querySelector("div[part='body']");
      expect(body).to.exist;
      body!.textContent = `
      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      Nulla blandit maximus iaculis. Donec quam lacus, feugiat vel pellentesque nec, 
      pharetra eu ante. Cras ante nisi, iaculis non sapien non, gravida tempus magna. 
      Aenean in ligula convallis, ullamcorper tortor id, vehicula mi. 
      Duis sit amet lacus blandit, lacinia ligula a, tristique tortor.`;
      await elementUpdated(subject);
      await expect(getComputedStyle(dialog!).height).to.not.equal("246px");
    });
  });

  describe("Styling", () => {
    it("has the --surface-dialog background colour", async () => {
      const dialog = subject.shadowRoot?.querySelector("dialog");
      expect(dialog).to.exist;
      await expect(getComputedStyle(dialog!).backgroundColor).to.equal(getCssVarColorValue(dialog!, "--surface-dialog"));
    });

    it("has the --foreground-primary font colour", async () => {
      const dialog = subject.shadowRoot?.querySelector("dialog");
      expect(dialog).to.exist;
      await expect(getComputedStyle(dialog!).color).to.equal(getCssVarColorValue(dialog!, "--foreground-primary"));
    });

    it("has the --border-default border colour and --stroke-thin border width", async () => {
      const dialog = subject.shadowRoot?.querySelector("dialog");
      expect(dialog).to.exist;
      await expect(getComputedStyle(dialog!).borderColor).to.equal(getCssVarColorValue(dialog!, "--border-default"));
      await expect(getComputedStyle(dialog!).borderTopWidth).to.equal(`${getCssVarPxValue(dialog!, "--stroke-thin")}px`);
    });

    it("has the --radius-element-md radius when rounded", async () => {
      const dialog = subject.shadowRoot?.querySelector("dialog");
      expect(dialog).to.exist;
      await expect(getComputedStyle(dialog!).borderTopLeftRadius).to.equal(`${getCssVarPxValue(dialog!, "--radius-element-md")}px`);
    });

    it("has no radius when sharp", async () => {
      subject.rounded = false;
      await elementUpdated(subject);
      const dialog = subject.shadowRoot?.querySelector("dialog");
      expect(dialog).to.exist;
      await expect(getComputedStyle(dialog!).borderTopLeftRadius).to.equal("0px");
    });

    it("has --space-md padding on the dialog, header and footer", async () => {
      const padding = `${getCssVarPxValue(subject, "--space-md")}px`;
      for (const selector of ["dialog", "header", "footer"]) {
        const el = subject.shadowRoot!.querySelector(selector)!;
        await expect(getComputedStyle(el).padding).to.equal(padding);
      }
    });

    it("has --space-md padding on the body, with --space-section at the bottom", async () => {
      const body = subject.shadowRoot!.querySelector("div[part='body']")!;
      const style = getComputedStyle(body);
      const padding = `${getCssVarPxValue(subject, "--space-md")}px`;
      await expect(style.paddingTop).to.equal(padding);
      await expect(style.paddingLeft).to.equal(padding);
      await expect(style.paddingRight).to.equal(padding);
      await expect(style.paddingBottom).to.equal(`${getCssVarPxValue(subject, "--space-section")}px`);
    });

    it("has the --title-large font for the title", async () => {
      const title = subject.shadowRoot!.querySelector("header h1")!;
      await expect(getComputedStyle(title).fontSize).to.equal(`${getCssVarPxValue(title, "--title-large-font-size")}px`);
      await expect(getComputedStyle(title).lineHeight).to.equal(`${getCssVarPxValue(title, "--title-large-line-height")}px`);
    });

    it("has the --foreground-primary icon colour for every flavor", async () => {
      for (const flavor of flavors) {
        subject = await createFlavoredDialog(subject, flavor as DialogFlavor);
        await elementUpdated(subject);
        const icon = subject.shadowRoot?.querySelector("zeta-icon");
        expect(icon).to.exist;
        await expect(getComputedStyle(icon!).color).to.equal(getCssVarColorValue(subject!, "--foreground-primary"));
      }
    });

    it("has the correct confirm button background colour when confirmButtonFlavor is changed", async () => {
      const buttonEl = subject.querySelector('zeta-button[slot="confirm"]')?.shadowRoot?.querySelector("button");
      expect(buttonEl).to.exist;
      for (const flavor of confirmButtonFlavors) {
        subject.confirmButtonFlavor = flavor as "primary" | "positive" | "negative";
        await elementUpdated(subject);
        if (flavor === "primary") {
          await expect(getComputedStyle(buttonEl!).backgroundColor).to.equal(getCssVarColorValue(buttonEl!, "--state-primary-enabled"));
        } else if (flavor === "positive") {
          await expect(getComputedStyle(buttonEl!).backgroundColor).to.equal(getCssVarColorValue(buttonEl!, "--state-positive-enabled"));
        } else if (flavor === "negative") {
          await expect(getComputedStyle(buttonEl!).backgroundColor).to.equal(getCssVarColorValue(buttonEl!, "--state-negative-enabled"));
        }
      }
    });

    it("has primary button flavour by default", async () => {
      const buttonEl = subject.querySelector('zeta-button[slot="confirm"]')?.shadowRoot?.querySelector("button");
      expect(buttonEl).to.exist;
      await expect(getComputedStyle(buttonEl!).backgroundColor).to.equal(getCssVarColorValue(buttonEl!, "--state-primary-enabled"));
    });

    it("has the correct background colour when confirm button is hovered for each flavor", async () => {
      const buttonEl = subject.querySelector('zeta-button[slot="confirm"]')?.shadowRoot?.querySelector("button");
      expect(buttonEl).to.exist;
      for (const flavor of confirmButtonFlavors) {
        subject.confirmButtonFlavor = flavor as "primary" | "positive" | "negative";
        await MouseActions.hover(buttonEl!);
        await elementUpdated(subject);
        if (flavor === "primary") {
          await expect(getComputedStyle(buttonEl!).backgroundColor).to.equal(getCssVarColorValue(buttonEl!, "--interactive-primary-background-hover"));
        } else if (flavor === "positive") {
          await expect(getComputedStyle(buttonEl!).backgroundColor).to.equal(getCssVarColorValue(buttonEl!, "--interactive-positive-background-hover"));
        } else if (flavor === "negative") {
          await expect(getComputedStyle(buttonEl!).backgroundColor).to.equal(getCssVarColorValue(buttonEl!, "--interactive-destructive-background-hover"));
        }
      }
    });

    it("has the correct background colour when the cancel button is hovered", async () => {
      const buttonEl = subject.querySelector('zeta-button[slot="cancel"]')?.shadowRoot?.querySelector("button");
      expect(buttonEl).to.exist;
      await MouseActions.hover(buttonEl!);
      await elementUpdated(subject);
      await expect(getComputedStyle(buttonEl!).backgroundColor).to.equal("rgb(243, 246, 250)");
    });
  });

  describe("Interaction", () => {
    it("closes the dialog when the close button is clicked", async () => {
      const dialog = subject.shadowRoot?.querySelector("dialog");
      expect(dialog).to.exist;
      const closeButton = subject.shadowRoot?.querySelector('zeta-icon[name="close"]');
      expect(closeButton).to.exist;
      const eventSpy = sinon.spy();
      closeButton!.addEventListener("click", eventSpy);
      await MouseActions.click(closeButton! as HTMLElement);
      await elementUpdated(subject);
      expect(dialog!.open).to.be.false;
    });
    it("opens the dialog when show() is called", async () => {
      const dialog = subject.shadowRoot?.querySelector("dialog");
      expect(dialog).to.exist;
      await subject.show();
      await elementUpdated(subject);
      expect(dialog!.open).to.be.true;
    });
    it("closes the dialog when hide() is called", async () => {
      const dialog = subject.shadowRoot?.querySelector("dialog");
      expect(dialog).to.exist;
      await subject.hide();
      await elementUpdated(subject);
      expect(dialog!.open).to.be.false;
    });
    it("calls the onClick handler when the confirm button is clicked", async () => {
      const confirmButton = subject.querySelector('zeta-button[slot="confirm"]');
      expect(confirmButton).to.exist;
      const eventSpy = sinon.spy();
      confirmButton!.addEventListener("click", eventSpy);
      await MouseActions.click(confirmButton! as HTMLElement);
      expect(eventSpy).to.have.been.calledOnce;
    });
    it("calls the onClick handler when the cancel button is clicked", async () => {
      const cancelButton = subject.querySelector('zeta-button[slot="cancel"]');
      expect(cancelButton).to.exist;
      const eventSpy = sinon.spy();
      cancelButton!.addEventListener("click", eventSpy);
      await MouseActions.click(cancelButton! as HTMLElement);
      expect(eventSpy).to.have.been.calledOnce;
    });
    it("calls the onClick handler when the other button is clicked", async () => {
      const otherButton = subject.querySelector('zeta-button[slot="other"]');
      expect(otherButton).to.exist;
      const eventSpy = sinon.spy();
      otherButton!.addEventListener("click", eventSpy);
      await MouseActions.click(otherButton! as HTMLElement);
      expect(eventSpy).to.have.been.calledOnce;
    });
  });
  // describe("Golden", () => {});

  // describe("Performance", () => {});
});
