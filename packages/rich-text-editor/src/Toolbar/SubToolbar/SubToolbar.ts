import type { SubToolbar, SubToolbarParams } from "../Toolbar-types";

/**
 * Creates a button of the narrow toolbar that shows the given groups in place of the toolbar.
 */
export const subToolbar = ({ label, icon, groups }: SubToolbarParams): SubToolbar => {
  return { type: "sub-toolbar", label, icon, groups };
};
