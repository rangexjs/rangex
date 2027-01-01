import {
  componentDropdown,
  type NarrowToolbarGroup,
  type NarrowToolbarRow,
  subToolbar,
  type ToolbarGroup,
  type ToolbarItem,
  type WideToolbarRow,
} from "#toolbar";
import { assertNever } from "#utilities";

import type {
  GetVisibleGroupsParams,
  GetVisibleItemParams,
  GetVisibleNarrowRowParams,
  GetVisibleWideRowsParams,
} from "./GetVisibleRows-types";

/*
 * Drops the dropdown entries without their extension. Returns null if nothing is left of the item.
 */
const getVisibleItem = ({ item, editor }: GetVisibleItemParams): ToolbarItem | null => {
  if (item.type === "button") {
    return item.isAvailable(editor) ? item : null;
  }

  if (item.type === "component-dropdown") {
    const availableEntries = item.entries.filter((entry) => entry.isAvailable(editor));

    if (!availableEntries.length) {
      return null;
    }

    const visibleDropdown = componentDropdown({ entries: availableEntries });

    return visibleDropdown;
  }

  return assertNever(item);
};

/*
 * Drops the items without their extension, then the groups left empty.
 */
const getVisibleGroups = ({ groups, editor }: GetVisibleGroupsParams): ToolbarGroup[] => {
  const visibleGroups: ToolbarGroup[] = [];

  for (const group of groups) {
    const visibleGroup: ToolbarGroup = [];

    for (const item of group) {
      const visibleItem = getVisibleItem({ item, editor });

      if (visibleItem) {
        visibleGroup.push(visibleItem);
      }
    }

    if (visibleGroup.length > 0) {
      visibleGroups.push(visibleGroup);
    }
  }

  return visibleGroups;
};

/*
 * Drops the items without their extension from the wide toolbar, then the groups and rows left empty.
 */
export const getVisibleWideRows = ({
  rows,
  editor,
}: GetVisibleWideRowsParams): WideToolbarRow[] => {
  const filteredRows = rows.map((row) => getVisibleGroups({ groups: row, editor }));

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
        const groups = getVisibleGroups({ groups: item.groups, editor });

        if (groups.length > 0) {
          visibleGroup.push(subToolbar({ label: item.label, icon: item.icon, groups }));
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
