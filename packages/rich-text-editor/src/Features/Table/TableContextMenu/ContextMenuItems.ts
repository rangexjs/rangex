import type {
  TableCellResizingAction,
  TableCellTypeAction,
  TableInsertDeleteAction,
  TableMergeSplitAction,
  TablePublicHandle,
  TableSectionTypeAction,
  TableVerticalAlignmentAction,
} from "@rangex/editor/table";
import type { ReactiveTableHandle } from "@rangex/solid";

import type { TableContextMenuUIOptions } from "#context";

export interface ActionItem {
  type: "button";
  label: string;
  disabled: () => boolean;
  checked: () => boolean | undefined;
  info: () => string | undefined;
  onClick: () => void;
}

export interface SubmenuItem {
  type: "submenu";
  label: string;
  items: ContextMenuItem[];
}

export type ContextMenuItem = ActionItem | SubmenuItem;

/** Returns the items of the given actions, in the given order, skipping duplicates. */
const selectItems = <Action extends string>(
  actions: Action[],
  items: Record<Action, ActionItem>,
): ActionItem[] => {
  const uniqueActions = [...new Set(actions)];

  return uniqueActions.map((action) => items[action]);
};

export interface CreateContextMenuItemsParams {
  handle: TablePublicHandle;
  $handle: ReactiveTableHandle;
  options: TableContextMenuUIOptions;
}

export const createContextMenuItems = ({
  handle,
  $handle,
  options,
}: CreateContextMenuItemsParams): ContextMenuItem[] => {
  const {
    sectionType = [],
    mergeSplit = [],
    insertDelete = [],
    cellType = [],
    verticalAlignment = [],
    cellResizing = [],
    clearContents = false,
  } = options;

  const sectionTypeItems: Record<TableSectionTypeAction, ActionItem> = {
    header: {
      type: "button",
      label: "Header",
      disabled: () => $handle.sectionType().header.disabled,
      checked: () => $handle.sectionType().header.checked,
      info: () => $handle.sectionType().header.info,
      onClick: () => handle.changeSectionType("header"),
    },
    body: {
      type: "button",
      label: "Body",
      disabled: () => $handle.sectionType().body.disabled,
      checked: () => $handle.sectionType().body.checked,
      info: () => $handle.sectionType().body.info,
      onClick: () => handle.changeSectionType("body"),
    },
    footer: {
      type: "button",
      label: "Footer",
      disabled: () => $handle.sectionType().footer.disabled,
      checked: () => $handle.sectionType().footer.checked,
      info: () => $handle.sectionType().footer.info,
      onClick: () => handle.changeSectionType("footer"),
    },
  };

  const mergeSplitItems: Record<TableMergeSplitAction, ActionItem> = {
    mergeSelected: {
      type: "button",
      label: "Merge selected",
      disabled: () => $handle.mergeSplit().mergeSelected.disabled,
      checked: () => $handle.mergeSplit().mergeSelected.checked,
      info: () => $handle.mergeSplit().mergeSelected.info,
      onClick: () => handle.changeMergeSplit("mergeSelected"),
    },
    mergeUp: {
      type: "button",
      label: "Merge up",
      disabled: () => $handle.mergeSplit().mergeUp.disabled,
      checked: () => $handle.mergeSplit().mergeUp.checked,
      info: () => $handle.mergeSplit().mergeUp.info,
      onClick: () => handle.changeMergeSplit("mergeUp"),
    },
    mergeDown: {
      type: "button",
      label: "Merge down",
      disabled: () => $handle.mergeSplit().mergeDown.disabled,
      checked: () => $handle.mergeSplit().mergeDown.checked,
      info: () => $handle.mergeSplit().mergeDown.info,
      onClick: () => handle.changeMergeSplit("mergeDown"),
    },
    mergeLeft: {
      type: "button",
      label: "Merge left",
      disabled: () => $handle.mergeSplit().mergeLeft.disabled,
      checked: () => $handle.mergeSplit().mergeLeft.checked,
      info: () => $handle.mergeSplit().mergeLeft.info,
      onClick: () => handle.changeMergeSplit("mergeLeft"),
    },
    mergeRight: {
      type: "button",
      label: "Merge right",
      disabled: () => $handle.mergeSplit().mergeRight.disabled,
      checked: () => $handle.mergeSplit().mergeRight.checked,
      info: () => $handle.mergeSplit().mergeRight.info,
      onClick: () => handle.changeMergeSplit("mergeRight"),
    },
    splitHorizontally: {
      type: "button",
      label: "Split horizontally",
      disabled: () => $handle.mergeSplit().splitHorizontally.disabled,
      checked: () => $handle.mergeSplit().splitHorizontally.checked,
      info: () => $handle.mergeSplit().splitHorizontally.info,
      onClick: () => handle.changeMergeSplit("splitHorizontally"),
    },
    splitVertically: {
      type: "button",
      label: "Split vertically",
      disabled: () => $handle.mergeSplit().splitVertically.disabled,
      checked: () => $handle.mergeSplit().splitVertically.checked,
      info: () => $handle.mergeSplit().splitVertically.info,
      onClick: () => handle.changeMergeSplit("splitVertically"),
    },
    splitFully: {
      type: "button",
      label: "Split fully",
      disabled: () => $handle.mergeSplit().splitFully.disabled,
      checked: () => $handle.mergeSplit().splitFully.checked,
      info: () => $handle.mergeSplit().splitFully.info,
      onClick: () => handle.changeMergeSplit("splitFully"),
    },
  };

  const insertDeleteItems: Record<TableInsertDeleteAction, ActionItem> = {
    insertRowAbove: {
      type: "button",
      label: "Insert row above",
      disabled: () => $handle.insertDelete().insertRowAbove.disabled,
      checked: () => $handle.insertDelete().insertRowAbove.checked,
      info: () => $handle.insertDelete().insertRowAbove.info,
      onClick: () => handle.changeInsertDelete("insertRowAbove"),
    },
    insertRowBelow: {
      type: "button",
      label: "Insert row below",
      disabled: () => $handle.insertDelete().insertRowBelow.disabled,
      checked: () => $handle.insertDelete().insertRowBelow.checked,
      info: () => $handle.insertDelete().insertRowBelow.info,
      onClick: () => handle.changeInsertDelete("insertRowBelow"),
    },
    insertColumnLeft: {
      type: "button",
      label: "Insert column left",
      disabled: () => $handle.insertDelete().insertColumnLeft.disabled,
      checked: () => $handle.insertDelete().insertColumnLeft.checked,
      info: () => $handle.insertDelete().insertColumnLeft.info,
      onClick: () => handle.changeInsertDelete("insertColumnLeft"),
    },
    insertColumnRight: {
      type: "button",
      label: "Insert column right",
      disabled: () => $handle.insertDelete().insertColumnRight.disabled,
      checked: () => $handle.insertDelete().insertColumnRight.checked,
      info: () => $handle.insertDelete().insertColumnRight.info,
      onClick: () => handle.changeInsertDelete("insertColumnRight"),
    },
    deleteRow: {
      type: "button",
      label: "Delete row",
      disabled: () => $handle.insertDelete().deleteRow.disabled,
      checked: () => $handle.insertDelete().deleteRow.checked,
      info: () => $handle.insertDelete().deleteRow.info,
      onClick: () => handle.changeInsertDelete("deleteRow"),
    },
    deleteColumn: {
      type: "button",
      label: "Delete column",
      disabled: () => $handle.insertDelete().deleteColumn.disabled,
      checked: () => $handle.insertDelete().deleteColumn.checked,
      info: () => $handle.insertDelete().deleteColumn.info,
      onClick: () => handle.changeInsertDelete("deleteColumn"),
    },
  };

  const cellTypeItems: Record<TableCellTypeAction, ActionItem> = {
    header: {
      type: "button",
      label: "Header",
      disabled: () => $handle.cellType().header.disabled,
      checked: () => $handle.cellType().header.checked,
      info: () => $handle.cellType().header.info,
      onClick: () => handle.changeCellType("header"),
    },
    data: {
      type: "button",
      label: "Data",
      disabled: () => $handle.cellType().data.disabled,
      checked: () => $handle.cellType().data.checked,
      info: () => $handle.cellType().data.info,
      onClick: () => handle.changeCellType("data"),
    },
  };

  const verticalAlignmentItems: Record<TableVerticalAlignmentAction, ActionItem> = {
    start: {
      type: "button",
      label: "Top",
      disabled: () => $handle.verticalAlignment().start.disabled,
      checked: () => $handle.verticalAlignment().start.checked,
      info: () => $handle.verticalAlignment().start.info,
      onClick: () => handle.changeVerticalAlignment("start"),
    },
    center: {
      type: "button",
      label: "Middle",
      disabled: () => $handle.verticalAlignment().center.disabled,
      checked: () => $handle.verticalAlignment().center.checked,
      info: () => $handle.verticalAlignment().center.info,
      onClick: () => handle.changeVerticalAlignment("center"),
    },
    end: {
      type: "button",
      label: "Bottom",
      disabled: () => $handle.verticalAlignment().end.disabled,
      checked: () => $handle.verticalAlignment().end.checked,
      info: () => $handle.verticalAlignment().end.info,
      onClick: () => handle.changeVerticalAlignment("end"),
    },
  };

  const cellResizingItems: Record<TableCellResizingAction, ActionItem> = {
    equalizeColumns: {
      type: "button",
      label: "Equalize columns",
      disabled: () => $handle.cellResizing().equalizeColumns.disabled,
      checked: () => $handle.cellResizing().equalizeColumns.checked,
      info: () => $handle.cellResizing().equalizeColumns.info,
      onClick: () => handle.changeCellResizing("equalizeColumns"),
    },
    minimizeRows: {
      type: "button",
      label: "Minimize rows",
      disabled: () => $handle.cellResizing().minimizeRows.disabled,
      checked: () => $handle.cellResizing().minimizeRows.checked,
      info: () => $handle.cellResizing().minimizeRows.info,
      onClick: () => handle.changeCellResizing("minimizeRows"),
    },
  };

  const submenus: SubmenuItem[] = [
    {
      type: "submenu",
      label: "Section type",
      items: selectItems(sectionType, sectionTypeItems),
    },
    {
      type: "submenu",
      label: "Merge & Split",
      items: selectItems(mergeSplit, mergeSplitItems),
    },
    {
      type: "submenu",
      label: "Insert & Delete",
      items: selectItems(insertDelete, insertDeleteItems),
    },
    {
      type: "submenu",
      label: "Cell type",
      items: selectItems(cellType, cellTypeItems),
    },
    {
      type: "submenu",
      label: "Vertical alignment",
      items: selectItems(verticalAlignment, verticalAlignmentItems),
    },
    {
      type: "submenu",
      label: "Cell resizing",
      items: selectItems(cellResizing, cellResizingItems),
    },
  ];

  const items: ContextMenuItem[] = submenus.filter((submenu) => submenu.items.length > 0);

  if (clearContents) {
    items.push({
      type: "button",
      label: "Clear contents",
      disabled: () => $handle.clearContents().disabled,
      checked: () => $handle.clearContents().checked,
      info: () => $handle.clearContents().info,
      onClick: () => handle.clear(),
    });
  }

  return items;
};
