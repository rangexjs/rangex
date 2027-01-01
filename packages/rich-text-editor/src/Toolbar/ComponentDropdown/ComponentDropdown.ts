import type { ComponentDropdown, ComponentDropdownParams } from "../Toolbar-types";

/**
 * Creates the toolbar's "Insert component" button, which opens a dropdown with the given components.
 */
export const componentDropdown = ({ entries }: ComponentDropdownParams): ComponentDropdown => {
  return { type: "component-dropdown", entries };
};
