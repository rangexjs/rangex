import type { ToolbarGroup, ToolbarLayout } from "#toolbar";
import { assertNever } from "#utilities";

import type { GetVisibleGroupParams, GetVisibleLayoutParams } from "./GetVisibleLayout-types";

const getVisibleGroup = ({ group, editor }: GetVisibleGroupParams): ToolbarGroup => {
  const visibleGroup: ToolbarGroup = [];

  for (const item of group) {
    if (item.type === "button") {
      if (item.isAvailable(editor)) {
        visibleGroup.push(item);
      }

      continue;
    }

    if (item.type === "component-dropdown") {
      const items = item.items.filter((entry) => entry.isAvailable(editor));

      if (items.length > 0) {
        visibleGroup.push({ ...item, items });
      }

      continue;
    }

    assertNever(item);
  }

  return visibleGroup;
};

/*
 * Drops the buttons without their extension, then any dropdown, group or row left empty.
 */
export const getVisibleLayout = ({ layout, editor }: GetVisibleLayoutParams): ToolbarLayout => {
  const rows = layout.map((row) => {
    const groups = row.map((group) => getVisibleGroup({ group, editor }));

    return groups.filter((group) => group.length > 0);
  });

  const visibleRows = rows.filter((row) => row.length > 0);

  return visibleRows;
};
