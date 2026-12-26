import type {
  NarrowToolbarGroup,
  NarrowToolbarRow,
  ToolbarGroup,
  ToolbarItem,
  ToolbarRow,
} from "#toolbar";
import { assertNever } from "#utilities";

import type {
  GetVisibleItemParams,
  GetVisibleNarrowRowParams,
  GetVisibleRowParams,
  GetVisibleRowsParams,
} from "./GetVisibleRows-types";

/*
 * Drops the dropdown entries without their extension. Returns null if nothing is left of the item.
 */
const getVisibleItem = ({ item, editor }: GetVisibleItemParams): ToolbarItem | null => {
  if (item.type === "button") {
    return item.isAvailable(editor) ? item : null;
  }

  if (item.type === "component-dropdown") {
    const availableEntries = item.items.filter((entry) => entry.isAvailable(editor));

    if (availableEntries.length === 0) {
      return null;
    }

    return { ...item, items: availableEntries };
  }

  return assertNever(item);
};

/*
 * Drops the items without their extension, then the groups left empty.
 */
const getVisibleRow = ({ row, editor }: GetVisibleRowParams): ToolbarRow => {
  const visibleRow: ToolbarRow = [];

  for (const group of row) {
    const visibleGroup: ToolbarGroup = [];

    for (const item of group) {
      const visibleItem = getVisibleItem({ item, editor });

      if (visibleItem) {
        visibleGroup.push(visibleItem);
      }
    }

    if (visibleGroup.length > 0) {
      visibleRow.push(visibleGroup);
    }
  }

  return visibleRow;
};

/*
 * Drops the items without their extension from the wide toolbar, then the groups and rows left empty.
 */
export const getVisibleRows = ({ rows, editor }: GetVisibleRowsParams): ToolbarRow[] => {
  const filteredRows = rows.map((row) => getVisibleRow({ row, editor }));

  const visibleRows = filteredRows.filter((row) => row.length > 0);

  return visibleRows;
};

/*
 * Drops the items without their extension from the narrow toolbar and its sub-toolbars, then the sub-toolbars and groups
 * left empty.
 */
export const getVisibleNarrowRow = ({
  row,
  editor,
}: GetVisibleNarrowRowParams): NarrowToolbarRow => {
  const visibleRow: NarrowToolbarRow = [];

  for (const group of row) {
    const visibleGroup: NarrowToolbarGroup = [];

    for (const item of group) {
      if (item.type === "sub-toolbar") {
        const groups = getVisibleRow({ row: item.groups, editor });

        if (groups.length > 0) {
          visibleGroup.push({ ...item, groups });
        }

        continue;
      }

      const visibleItem = getVisibleItem({ item, editor });

      if (visibleItem) {
        visibleGroup.push(visibleItem);
      }
    }

    if (visibleGroup.length > 0) {
      visibleRow.push(visibleGroup);
    }
  }

  return visibleRow;
};
