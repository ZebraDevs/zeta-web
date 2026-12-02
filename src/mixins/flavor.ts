import type { LitElement } from "lit";
import type { Constructor } from "./utils.js";
import { property } from "lit/decorators.js";
import styles from "./flavor.styles.js";

export type Flavor =
  | "primary"
  | "positive"
  | "negative"
  | "outline"
  | "outline-subtle"
  | "text"
  | "inverse"
  | "subtle"
  | "gradient"
  | "text-gradient"
  | "contrast"
  | "outline-contrast"
  | "custom";

export type ButtonFlavor = Exclude<Flavor, "inverse" | "ghost" | "default">;
export type FabFlavor = Extract<Flavor, "primary" | "secondary" | "inverse">;
export type TileButtonFlavor = Extract<Flavor, "outline-subtle">;
export type SearchFlavor = "gradient" | "ghost" | "default";
export type DialogFlavor = "default" | "info" | "success" | "warning" | "error";
export type StepperItemFlavor = "partial" | "success" | "active" | "default";
export type SegmentedControlFlavor = "default" | "inverse";

export declare class FlavoredInterface {
  flavor: Flavor;
}

/**
 * A mixin class that adds a `flavor` property to components, allowing them to be styled with predefined visual variants.
 *
 * Adds flavor attribute and associated styles.
 * @cssproperty --flavor-background-color - Override to set the background color of the element when flavor is `custom`.
 * @cssproperty --flavor-text-color - Override to set the text color of the element when flavor is `custom`.
 * @cssproperty --flavor-disabled-background-color - Override to set the background color of the element when disabled and flavor is `custom`.
 * @cssproperty --flavor-disabled-text-color - Override to set the text color of the element when disabled and flavor is `custom`.
 * @param superClass - LitElement to add mixin to
 * @returns - component with mixin applied.
 */
export const Flavored = <T extends Constructor<LitElement>>(superClass: T) => {
  class FlavoredClass extends superClass {
    /** Flavor of component.
     *
     * Values:
     * * primary - blue background.
     * * positive - green background.
     * * negative - red background.
     * * outline - primary outline only.
     * * outline-subtle - grey outline only.
     * * text - primary text only.
     * * inverse - black/white background. Note that this flavor is not supported in all components.
     * * subtle - white background with grey text. Same action colors as 'text' flavor.
     * * gradient - gradient background.
     * * text-gradient - gradient text/icon with no background.
     * * contrast - (Experimental) near-black background in light mode, near-white in dark. Only supported by buttons.
     * * outline-contrast - (Experimental) near-black outline and text in light mode, near-white in dark. Only supported by buttons.
     * * custom - custom color background with custom color text/icon.
     *
     * @remarks The value `"secondary"` is no longer supported and should not be used.
     */
    @property({ type: String, reflect: true }) flavor: Flavor = "primary";

    static styles = [(superClass as unknown as typeof LitElement).styles ?? [], styles];
  }

  return FlavoredClass as Constructor<FlavoredInterface & LitElement> & T;
};
