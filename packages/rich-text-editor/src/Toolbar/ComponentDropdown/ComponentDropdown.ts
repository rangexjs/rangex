import type { ComponentDropdown, ComponentDropdownParams } from "../Toolbar-types";

/**
 * Creates the toolbar's "Insert component" button, which opens a dropdown with the given components.
 */
export const componentDropdown = ({ items }: ComponentDropdownParams): ComponentDropdown => {
  return { type: "component-dropdown", items };
};
