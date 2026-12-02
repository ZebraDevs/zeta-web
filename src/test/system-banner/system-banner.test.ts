import { fixture, html, expect, waitUntil } from "@open-wc/testing";
import { sendKeys } from "@web/test-runner-commands";
import type { ZetaSystemBanner } from "../../components/system-banner/system-banner";
import { getCssVarColorValue, getCssVarPxValue, MouseActions } from "../utils";
import "../../components/system-banner/system-banner.js";
import "../../index.css";
import { contrastTest } from "../accessibility-utils/accessibility-test-runner.js";

describe("zeta-system-banner", () => {
  let subject: ZetaSystemBanner;

  const createComponent = async (template = html`<zeta-system-banner text="Banner title"></zeta-system-banner>`) => fixture<ZetaSystemBanner>(template);

  beforeEach(async () => {
    subject = await createComponent();
  });

  describe("Accessibility", () => {
    it("meets accessibility requirements", async () => {
      await expect(subject).shadowDom.to.be.accessible();
    });

    it("meets accessibility requirements with a description and dismiss button", async () => {
      subject = await createComponent(
        html`<zeta-system-banner text="Banner title" description="Description" status="negative" dismissible></zeta-system-banner>`
      );

      await expect(subject).shadowDom.to.be.accessible();
    });

    it("names the dismiss button", async () => {
      subject.dismissible = true;
      await subject.updateComplete;

      const dismiss = subject.shadowRoot!.querySelector(".dismiss") as HTMLButtonElement;
      expect(dismiss.getAttribute("aria-label")).to.equal("Dismiss");
    });

    it("meets contrast requirements for every status", async () => {
      for (const status of ["default", "positive", "info", "warning", "negative"] as const) {
        subject = await createComponent(
          html`<zeta-system-banner text="Banner title" description="Description" status=${status} dismissible></zeta-system-banner>`
        );
        const root = subject.shadowRoot!.querySelector(".system-banner") as HTMLDivElement;
        await contrastTest(`System banner ${status}`, root, root);
      }
    });
  });

  describe("Content", () => {
    it("displays the text property as the title", () => {
      const title = subject.shadowRoot!.querySelector(".title") as HTMLElement;

      expect(title.textContent.trim()).to.equal("Banner title");
    });

    it("keeps the default slot as a title fallback", async () => {
      subject = await createComponent(html`<zeta-system-banner>Slotted title</zeta-system-banner>`);
      const slot = subject.shadowRoot!.querySelector(".title slot") as HTMLSlotElement;
      const textNode = slot.assignedNodes({ flatten: true }).find(node => node.nodeType === Node.TEXT_NODE) as Text;

      expect(textNode.textContent).to.equal("Slotted title");
    });

    it("displays the description under the title", async () => {
      subject.description = "Supporting text";
      await subject.updateComplete;

      const description = subject.shadowRoot!.querySelector('[part="description"]') as HTMLElement;
      expect(description.textContent).to.equal("Supporting text");
    });

    it("hides the description when hideDescription is set", async () => {
      subject.description = "Supporting text";
      subject.hideDescription = true;
      await subject.updateComplete;

      expect(subject.shadowRoot!.querySelector('[part="description"]')).to.not.exist;
    });

    it("removes the leading icon slot when hideLeadingIcon is set", async () => {
      subject = await createComponent(
        html`<zeta-system-banner text="Banner title" hideLeadingIcon><zeta-icon slot="leadingIcon">star</zeta-icon></zeta-system-banner>`
      );

      expect(subject.shadowRoot!.querySelector('slot[name="leadingIcon"]')).to.not.exist;
    });

    it("renders the actions slot", () => {
      expect(subject.shadowRoot!.querySelector('slot[name="actions"]')).to.exist;
    });

    it("removes the actions slot when hideActions is set", async () => {
      subject.hideActions = true;
      await subject.updateComplete;

      expect(subject.shadowRoot!.querySelector('slot[name="actions"]')).to.not.exist;
    });
  });

  describe("Dimensions", () => {
    it("uses the space-2xl minimum block size", () => {
      const root = subject.shadowRoot!.querySelector(".system-banner") as HTMLDivElement;

      expect(parseFloat(getComputedStyle(root).minBlockSize)).to.equal(getCssVarPxValue(subject, "--space-2xl"));
    });

    it("grows taller when a description is added", async () => {
      const root = subject.shadowRoot!.querySelector(".system-banner") as HTMLDivElement;
      const heightWithoutDescription = root.getBoundingClientRect().height;

      subject.description = "A longer supporting line that adds a second row of content to the banner.";
      await subject.updateComplete;

      expect(root.getBoundingClientRect().height).to.be.greaterThan(heightWithoutDescription);
    });
  });

  describe("Styling", () => {
    it("sets the background for each status", async () => {
      const cases = [
        { status: "default", background: "--feedback-success-background-strong" },
        { status: "positive", background: "--feedback-success-background-strong" },
        { status: "info", background: "--feedback-info-background-strong" },
        { status: "warning", background: "--feedback-warning-background-strong" },
        { status: "negative", background: "--feedback-error-background-strong" }
      ] as const;

      for (const testCase of cases) {
        subject.status = testCase.status;
        await subject.updateComplete;

        const root = subject.shadowRoot!.querySelector(".system-banner") as HTMLDivElement;
        expect(getComputedStyle(root).backgroundColor, testCase.status).to.equal(getCssVarColorValue(subject, testCase.background));
      }
    });

    it("uses the on-strong foreground for the title", () => {
      const root = subject.shadowRoot!.querySelector(".system-banner") as HTMLDivElement;

      expect(getComputedStyle(root).color).to.equal(getCssVarColorValue(subject, "--foreground-on-strong"));
    });

    it("lets --system-banner-background-color override the status background", async () => {
      subject.style.setProperty("--system-banner-background-color", "rgb(10, 20, 30)");
      await subject.updateComplete;

      const root = subject.shadowRoot!.querySelector(".system-banner") as HTMLDivElement;
      expect(getComputedStyle(root).backgroundColor).to.equal("rgb(10, 20, 30)");
    });
  });

  describe("Interaction", () => {
    it("does not render the dismiss button by default", () => {
      expect(subject.shadowRoot!.querySelector(".dismiss")).to.not.exist;
    });

    it("dispatches the close event when the dismiss button is clicked", async () => {
      subject.dismissible = true;
      await subject.updateComplete;

      let closeEvent: Event | undefined;
      subject.addEventListener("close", event => {
        closeEvent = event;
      });

      await MouseActions.click(subject.shadowRoot!.querySelector(".dismiss") as HTMLButtonElement, "left");

      await waitUntil(() => closeEvent, "close event should be dispatched", { timeout: 100 });
      expect(closeEvent!.bubbles).to.be.true;
      expect(closeEvent!.composed).to.be.true;
    });

    it("keeps the banner in the page after the dismiss button is clicked", async () => {
      subject.dismissible = true;
      await subject.updateComplete;

      await MouseActions.click(subject.shadowRoot!.querySelector(".dismiss") as HTMLButtonElement, "left");

      expect(document.querySelector("zeta-system-banner")).to.exist;
    });

    it("dispatches the close event when the dismiss button is enter pressed", async () => {
      subject.dismissible = true;
      await subject.updateComplete;

      let closed = false;
      subject.addEventListener("close", () => {
        closed = true;
      });

      const dismiss = subject.shadowRoot!.querySelector(".dismiss") as HTMLButtonElement;
      dismiss.focus();
      await sendKeys({ press: "Enter" });

      await waitUntil(() => closed, "close event should be dispatched", { timeout: 100 });
    });
  });
});
