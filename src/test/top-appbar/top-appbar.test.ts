import { fixture, html, expect } from "@open-wc/testing";
import type { ZetaTopAppbar } from "../../components/top-appbar/top-appbar.js";
import "../../components/top-appbar/top-appbar.js";
import "../../components/button/button.js";
import "../../index.css";
import { contrastTest } from "../accessibility-utils/accessibility-test-runner.js";
import { getCssVarColorValue, getCssVarPxValue } from "../utils.js";

describe("zeta-top-appbar", () => {
  const header = (appbar: ZetaTopAppbar) => appbar.shadowRoot?.querySelector("header") as HTMLElement;
  const title = (appbar: ZetaTopAppbar) => appbar.shadowRoot?.querySelector(".title") as HTMLElement;

  describe("Accessibility", () => {
    it("meets aria requirements", async () => {
      const appbar: ZetaTopAppbar = await fixture(html`<zeta-top-appbar><div>Title</div></zeta-top-appbar>`);
      await expect(appbar).shadowDom.to.be.accessible();
    });

    it("meets contrast requirements", async () => {
      const appbar: ZetaTopAppbar = await fixture(html`<zeta-top-appbar><div>Title</div></zeta-top-appbar>`);
      await contrastTest("Top Appbar", title(appbar), header(appbar));
    });

    it("announces changes to the selection count", async () => {
      const appbar: ZetaTopAppbar = await fixture(html`<zeta-top-appbar type="contextual"><div>2 Items</div></zeta-top-appbar>`);
      expect(title(appbar).getAttribute("aria-live")).to.equal("polite");
    });

    it("announces changes to the selection count on contextual alt", async () => {
      const appbar: ZetaTopAppbar = await fixture(html`<zeta-top-appbar type="contextual-alt"><div>2 Items</div></zeta-top-appbar>`);
      expect(title(appbar).getAttribute("aria-live")).to.equal("polite");
    });

    it("does not announce the title on default", async () => {
      const appbar: ZetaTopAppbar = await fixture(html`<zeta-top-appbar><div>Title</div></zeta-top-appbar>`);
      expect(title(appbar).hasAttribute("aria-live")).to.be.false;
    });
  });

  describe("Content", () => {
    it("renders the appbar with default values", async () => {
      const appbar: ZetaTopAppbar = await fixture(html`<zeta-top-appbar></zeta-top-appbar>`);
      expect(appbar.centered).to.be.false;
      expect(appbar.extended).to.be.false;
      expect(appbar.type).to.be.undefined;
      expect(appbar.shape).to.equal("sharp");
      expect(header(appbar).classList.contains("default")).to.be.true;
    });

    it("renders the appbar with centered title", async () => {
      const appbar: ZetaTopAppbar = await fixture(html`<zeta-top-appbar centered></zeta-top-appbar>`);
      expect(appbar.centered).to.be.true;
      expect(appbar.extended).to.be.false;
      expect(header(appbar).classList.contains("centered")).to.be.true;
    });

    it("renders the appbar with extended title", async () => {
      const appbar: ZetaTopAppbar = await fixture(html`<zeta-top-appbar extended></zeta-top-appbar>`);
      expect(appbar.centered).to.be.false;
      expect(appbar.extended).to.be.true;
      expect(header(appbar).classList.contains("extended")).to.be.true;
    });

    it("renders each arrangement from type", async () => {
      const types = ["default", "centered", "contextual", "contextual-alt", "search", "extended"] as const;
      for (const type of types) {
        const appbar: ZetaTopAppbar = await fixture(html`<zeta-top-appbar type=${type}></zeta-top-appbar>`);
        expect(appbar.type).to.equal(type);
        expect(header(appbar).classList.contains(type)).to.be.true;
      }
    });

    it("prefers type over the deprecated flags", async () => {
      const appbar: ZetaTopAppbar = await fixture(html`<zeta-top-appbar type="default" extended></zeta-top-appbar>`);
      expect(header(appbar).classList.contains("default")).to.be.true;
      expect(header(appbar).classList.contains("extended")).to.be.false;
    });

    it("places the title below the controls only on extended", async () => {
      const extended: ZetaTopAppbar = await fixture(html`<zeta-top-appbar type="extended"></zeta-top-appbar>`);
      expect(header(extended).lastElementChild?.classList.contains("title")).to.be.true;

      const standard: ZetaTopAppbar = await fixture(html`<zeta-top-appbar type="default"></zeta-top-appbar>`);
      expect(header(standard).lastElementChild?.classList.contains("body")).to.be.true;
    });

    it("renders content in the appbars leading slot", async () => {
      const appbar = await fixture(html`
        <zeta-top-appbar>
          <div slot="leading">Leading content</div>
        </zeta-top-appbar>
      `);

      const slot: HTMLSlotElement | null | undefined = appbar.shadowRoot?.querySelector("#leading-slot");
      expect(slot?.assignedElements()).to.not.be.empty;
    });

    it("renders content in the appbars trailing slot", async () => {
      const appbar = await fixture(html`
        <zeta-top-appbar>
          <div slot="trailing">trailing content</div>
        </zeta-top-appbar>
      `);

      const slot: HTMLSlotElement | null | undefined = appbar.shadowRoot?.querySelector("#trailing-slot");
      expect(slot?.assignedElements()).to.not.be.empty;
    });

    it("renders content in the appbar", async () => {
      const appbar = await fixture(html` <zeta-top-appbar> <div>Title</div> </zeta-top-appbar> `);

      const slot: HTMLSlotElement | null | undefined = appbar.shadowRoot?.querySelector("#content-slot");
      expect(slot?.assignedElements()).to.not.be.empty;
    });

    it("renders a search field on the search arrangement", async () => {
      const appbar = await fixture(html`
        <zeta-top-appbar type="search">
          <zeta-search hasIcon placeholder="Search"></zeta-search>
        </zeta-top-appbar>
      `);

      const slot: HTMLSlotElement | null | undefined = appbar.shadowRoot?.querySelector("#content-slot");
      expect(slot?.assignedElements()[0]?.tagName).to.equal("ZETA-SEARCH");
    });
  });

  describe("Dimensions", () => {
    it("default bar is 60px tall", async () => {
      const appbar: ZetaTopAppbar = await fixture(html`<zeta-top-appbar><div>Title</div></zeta-top-appbar>`);
      const expected = 2 * getCssVarPxValue(appbar, "--space-md") + getCssVarPxValue(appbar, "--control-sm");
      expect(header(appbar).getBoundingClientRect().height).to.equal(expected);
      expect(expected).to.equal(60);
    });

    it("extended bar adds a title row below the controls", async () => {
      const appbar: ZetaTopAppbar = await fixture(html`<zeta-top-appbar type="extended"><div>Title</div></zeta-top-appbar>`);
      const expected =
        2 * getCssVarPxValue(appbar, "--space-md") +
        getCssVarPxValue(appbar, "--control-sm") +
        getCssVarPxValue(appbar, "--space-lg") +
        getCssVarPxValue(appbar, "--label-large-line-height");
      expect(header(appbar).getBoundingClientRect().height).to.equal(expected);
      expect(expected).to.equal(100);
    });
  });

  describe("Styling", () => {
    it("uses the surface section token", async () => {
      const appbar: ZetaTopAppbar = await fixture(html`<zeta-top-appbar><div>Title</div></zeta-top-appbar>`);
      expect(getComputedStyle(header(appbar)).backgroundColor).to.equal(getCssVarColorValue(appbar, "--surface-section"));
    });

    it("uses space tokens for padding", async () => {
      const appbar: ZetaTopAppbar = await fixture(html`<zeta-top-appbar><div>Title</div></zeta-top-appbar>`);
      const style = getComputedStyle(header(appbar));
      expect(style.paddingTop).to.equal(`${getCssVarPxValue(appbar, "--space-md")}px`);
      expect(style.paddingBottom).to.equal(`${getCssVarPxValue(appbar, "--space-md")}px`);
      expect(style.paddingLeft).to.equal(`${getCssVarPxValue(appbar, "--space-sm")}px`);
      expect(style.paddingRight).to.equal(`${getCssVarPxValue(appbar, "--space-sm")}px`);
    });

    it("uses label large for the title on default", async () => {
      const appbar: ZetaTopAppbar = await fixture(html`<zeta-top-appbar><div>Title</div></zeta-top-appbar>`);
      expect(getComputedStyle(title(appbar)).fontSize).to.equal(`${getCssVarPxValue(appbar, "--label-large-font-size")}px`);
    });

    it("uses label medium for the title on centered", async () => {
      const appbar: ZetaTopAppbar = await fixture(html`<zeta-top-appbar type="centered"><div>Title</div></zeta-top-appbar>`);
      expect(getComputedStyle(title(appbar)).fontSize).to.equal(`${getCssVarPxValue(appbar, "--label-medium-font-size")}px`);
      expect(getComputedStyle(title(appbar)).justifyContent).to.equal("center");
    });

    it("uses label medium for the selection count on contextual", async () => {
      const appbar: ZetaTopAppbar = await fixture(html`<zeta-top-appbar type="contextual"><div>2 Items</div></zeta-top-appbar>`);
      expect(getComputedStyle(title(appbar)).fontSize).to.equal(`${getCssVarPxValue(appbar, "--label-medium-font-size")}px`);
    });

    it("closes the gap between the leading control and the count on contextual", async () => {
      const appbar: ZetaTopAppbar = await fixture(html`<zeta-top-appbar type="contextual"><div>2 Items</div></zeta-top-appbar>`);
      const body = appbar.shadowRoot?.querySelector(".body") as HTMLElement;
      expect(getComputedStyle(body).columnGap).to.equal("0px");
    });

    it("keeps space md between the leading control and the button on contextual alt", async () => {
      const appbar: ZetaTopAppbar = await fixture(html`<zeta-top-appbar type="contextual-alt"><div>2 Items</div></zeta-top-appbar>`);
      const body = appbar.shadowRoot?.querySelector(".body") as HTMLElement;
      expect(getComputedStyle(body).columnGap).to.equal(`${getCssVarPxValue(appbar, "--space-md")}px`);
    });

    it("insets the extended title by space sm on each side", async () => {
      const appbar: ZetaTopAppbar = await fixture(html`<zeta-top-appbar type="extended"><div>Title</div></zeta-top-appbar>`);
      const style = getComputedStyle(title(appbar));
      expect(style.paddingLeft).to.equal(`${getCssVarPxValue(appbar, "--space-sm")}px`);
      expect(style.paddingRight).to.equal(`${getCssVarPxValue(appbar, "--space-sm")}px`);
    });

    it("spaces extended rows by space lg", async () => {
      const appbar: ZetaTopAppbar = await fixture(html`<zeta-top-appbar type="extended"><div>Title</div></zeta-top-appbar>`);
      expect(getComputedStyle(header(appbar)).rowGap).to.equal(`${getCssVarPxValue(appbar, "--space-lg")}px`);
    });

    it("rounds the bar's own corners on rounded shape", async () => {
      const appbar: ZetaTopAppbar = await fixture(html`<zeta-top-appbar shape="rounded"><div>Title</div></zeta-top-appbar>`);
      expect(getComputedStyle(header(appbar)).borderTopLeftRadius).to.equal(`${getCssVarPxValue(appbar, "--radius-element-sm")}px`);
    });

    it("keeps square corners on sharp shape", async () => {
      const appbar: ZetaTopAppbar = await fixture(html`<zeta-top-appbar shape="sharp"><div>Title</div></zeta-top-appbar>`);
      expect(getComputedStyle(header(appbar)).borderTopLeftRadius).to.equal("0px");
    });
  });

  // describe("Interaction", () => {});

  // describe("Golden", () => {});

  // describe("Performance", () => {});
});
