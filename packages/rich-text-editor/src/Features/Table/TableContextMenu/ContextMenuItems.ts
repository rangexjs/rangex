import type {
  TableCellResizingAction,
  TableCellTypeAction,
  TableInsertDeleteAction,
  TableLimits,
  TableMergeSplitAction,
  TablePublicHandle,
  TableSectionTypeAction,
  TableVerticalAlignmentAction,
} from "@rangex/editor/table";
import type { ReactiveTableHandle } from "@rangex/solid";

import type { TableContextMenuUIOptions } from "#context";
import type { IconName } from "#ui";

import { getInsertDeleteInfo, getMergeSplitInfo, getSectionTypeInfo } from "../TableActionInfo";

export interface ActionItem {
  type: "button";
  label: string;
  icon: IconName;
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
  limits: TableLimits;
}

export const createContextMenuItems = ({
  handle,
  $handle,
  options,
  limits,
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
      icon: "TableHeader",
      disabled: () => $handle.sectionType().header.disabled,
      checked: () => $handle.sectionType().header.checked,
      info: () =>
        getSectionTypeInfo({ action: "header", reason: $handle.sectionType().header.reason }),
      onClick: () => handle.changeSectionType("header"),
    },
    body: {
      type: "button",
      label: "Body",
      icon: "TableBody",
      disabled: () => $handle.sectionType().body.disabled,
      checked: () => $handle.sectionType().body.checked,
      info: () => getSectionTypeInfo({ action: "body", reason: $handle.sectionType().body.reason }),
      onClick: () => handle.changeSectionType("body"),
    },
    footer: {
      type: "button",
      label: "Footer",
      icon: "TableFoot",
      disabled: () => $handle.sectionType().footer.disabled,
      checked: () => $handle.sectionType().footer.checked,
      info: () =>
        getSectionTypeInfo({ action: "footer", reason: $handle.sectionType().footer.reason }),
      onClick: () => handle.changeSectionType("footer"),
    },
  };

  const mergeSplitItems: Record<TableMergeSplitAction, ActionItem> = {
    mergeSelected: {
      type: "button",
      label: "Merge selected",
      icon: "TableCellMerge",
      disabled: () => $handle.mergeSplit().mergeSelected.disabled,
      checked: () => $handle.mergeSplit().mergeSelected.checked,
      info: () =>
        getMergeSplitInfo({
          action: "mergeSelected",
          reason: $handle.mergeSplit().mergeSelected.reason,
          limits,
        }),
      onClick: () => handle.changeMergeSplit("mergeSelected"),
    },
    mergeUp: {
      type: "button",
      label: "Merge up",
      icon: "TableCellMerge",
      disabled: () => $handle.mergeSplit().mergeUp.disabled,
      checked: () => $handle.mergeSplit().mergeUp.checked,
      info: () =>
        getMergeSplitInfo({
          action: "mergeUp",
          reason: $handle.mergeSplit().mergeUp.reason,
          limits,
        }),
      onClick: () => handle.changeMergeSplit("mergeUp"),
    },
    mergeDown: {
      type: "button",
      label: "Merge down",
      icon: "TableCellMerge",
      disabled: () => $handle.mergeSplit().mergeDown.disabled,
      checked: () => $handle.mergeSplit().mergeDown.checked,
      info: () =>
        getMergeSplitInfo({
          action: "mergeDown",
          reason: $handle.mergeSplit().mergeDown.reason,
          limits,
        }),
      onClick: () => handle.changeMergeSplit("mergeDown"),
    },
    mergeLeft: {
      type: "button",
      label: "Merge left",
      icon: "TableCellMerge",
      disabled: () => $handle.mergeSplit().mergeLeft.disabled,
      checked: () => $handle.mergeSplit().mergeLeft.checked,
      info: () =>
        getMergeSplitInfo({
          action: "mergeLeft",
          reason: $handle.mergeSplit().mergeLeft.reason,
          limits,
        }),
      onClick: () => handle.changeMergeSplit("mergeLeft"),
    },
    mergeRight: {
      type: "button",
      label: "Merge right",
      icon: "TableCellMerge",
      disabled: () => $handle.mergeSplit().mergeRight.disabled,
      checked: () => $handle.mergeSplit().mergeRight.checked,
      info: () =>
        getMergeSplitInfo({
          action: "mergeRight",
          reason: $handle.mergeSplit().mergeRight.reason,
          limits,
        }),
      onClick: () => handle.changeMergeSplit("mergeRight"),
    },
    splitHorizontally: {
      type: "button",
      label: "Split horizontally",
      icon: "TableCellSplit",
      disabled: () => $handle.mergeSplit().splitHorizontally.disabled,
      checked: () => $handle.mergeSplit().splitHorizontally.checked,
      info: () =>
        getMergeSplitInfo({
          action: "splitHorizontally",
          reason: $handle.mergeSplit().splitHorizontally.reason,
          limits,
        }),
      onClick: () => handle.changeMergeSplit("splitHorizontally"),
    },
    splitVertically: {
      type: "button",
      label: "Split vertically",
      icon: "TableCellSplit",
      disabled: () => $handle.mergeSplit().splitVertically.disabled,
      checked: () => $handle.mergeSplit().splitVertically.checked,
      info: () =>
        getMergeSplitInfo({
          action: "splitVertically",
          reason: $handle.mergeSplit().splitVertically.reason,
          limits,
        }),
      onClick: () => handle.changeMergeSplit("splitVertically"),
    },
    splitFully: {
      type: "button",
      label: "Split fully",
      icon: "TableCellSplit",
      disabled: () => $handle.mergeSplit().splitFully.disabled,
      checked: () => $handle.mergeSplit().splitFully.checked,
      info: () =>
        getMergeSplitInfo({
          action: "splitFully",
          reason: $handle.mergeSplit().splitFully.reason,
          limits,
        }),
      onClick: () => handle.changeMergeSplit("splitFully"),
    },
  };

  const insertDeleteItems: Record<TableInsertDeleteAction, ActionItem> = {
    insertRowAbove: {
      type: "button",
      label: "Insert row above",
      icon: "TableInsertAbove",
      disabled: () => $handle.insertDelete().insertRowAbove.disabled,
      checked: () => $handle.insertDelete().insertRowAbove.checked,
      info: () =>
        getInsertDeleteInfo({
          action: "insertRowAbove",
          reason: $handle.insertDelete().insertRowAbove.reason,
          limits,
        }),
      onClick: () => handle.changeInsertDelete("insertRowAbove"),
    },
    insertRowBelow: {
      type: "button",
      label: "Insert row below",
      icon: "TableInsertBelow",
      disabled: () => $handle.insertDelete().insertRowBelow.disabled,
      checked: () => $handle.insertDelete().insertRowBelow.checked,
      info: () =>
        getInsertDeleteInfo({
          action: "insertRowBelow",
          reason: $handle.insertDelete().insertRowBelow.reason,
          limits,
        }),
      onClick: () => handle.changeInsertDelete("insertRowBelow"),
    },
    insertColumnLeft: {
      type: "button",
      label: "Insert column left",
      icon: "TableInsertLeft",
      disabled: () => $handle.insertDelete().insertColumnLeft.disabled,
      checked: () => $handle.insertDelete().insertColumnLeft.checked,
      info: () =>
        getInsertDeleteInfo({
          action: "insertColumnLeft",
          reason: $handle.insertDelete().insertColumnLeft.reason,
          limits,
        }),
      onClick: () => handle.changeInsertDelete("insertColumnLeft"),
    },
    insertColumnRight: {
      type: "button",
      label: "Insert column right",
      icon: "TableInsertRight",
      disabled: () => $handle.insertDelete().insertColumnRight.disabled,
      checked: () => $handle.insertDelete().insertColumnRight.checked,
      info: () =>
        getInsertDeleteInfo({
          action: "insertColumnRight",
          reason: $handle.insertDelete().insertColumnRight.reason,
          limits,
        }),
      onClick: () => handle.changeInsertDelete("insertColumnRight"),
    },
    deleteRow: {
      type: "button",
      label: "Delete row",
      icon: "TableDeleteRow",
      disabled: () => $handle.insertDelete().deleteRow.disabled,
      checked: () => $handle.insertDelete().deleteRow.checked,
      info: () =>
        getInsertDeleteInfo({
          action: "deleteRow",
          reason: $handle.insertDelete().deleteRow.reason,
          limits,
        }),
      onClick: () => handle.changeInsertDelete("deleteRow"),
    },
    deleteColumn: {
      type: "button",
      label: "Delete column",
      icon: "TableDeleteCol",
      disabled: () => $handle.insertDelete().deleteColumn.disabled,
      checked: () => $handle.insertDelete().deleteColumn.checked,
      info: () =>
        getInsertDeleteInfo({
          action: "deleteColumn",
          reason: $handle.insertDelete().deleteColumn.reason,
          limits,
        }),
      onClick: () => handle.changeInsertDelete("deleteColumn"),
    },
  };

  const cellTypeItems: Record<TableCellTypeAction, ActionItem> = {
    header: {
      type: "button",
      label: "Header",
      icon: "Trash",
      disabled: () => $handle.cellType().header.disabled,
      checked: () => $handle.cellType().header.checked,
      info: () => undefined,
      onClick: () => handle.changeCellType("header"),
    },
    data: {
      type: "button",
      label: "Data",
      icon: "Trash",
      disabled: () => $handle.cellType().data.disabled,
      checked: () => $handle.cellType().data.checked,
      info: () => undefined,
      onClick: () => handle.changeCellType("data"),
    },
  };

  const verticalAlignmentItems: Record<TableVerticalAlignmentAction, ActionItem> = {
    start: {
      type: "button",
      label: "Top",
      icon: "AlignTopSimple",
      disabled: () => $handle.verticalAlignment().start.disabled,
      checked: () => $handle.verticalAlignment().start.checked,
      info: () => undefined,
      onClick: () => handle.changeVerticalAlignment("start"),
    },
    center: {
      type: "button",
      label: "Middle",
      icon: "AlignCenterVerticalSimple",
      disabled: () => $handle.verticalAlignment().center.disabled,
      checked: () => $handle.verticalAlignment().center.checked,
      info: () => undefined,
      onClick: () => handle.changeVerticalAlignment("center"),
    },
    end: {
      type: "button",
      label: "Bottom",
      icon: "AlignBottomSimple",
      disabled: () => $handle.verticalAlignment().end.disabled,
      checked: () => $handle.verticalAlignment().end.checked,
      info: () => undefined,
      onClick: () => handle.changeVerticalAlignment("end"),
    },
  };

  const cellResizingItems: Record<TableCellResizingAction, ActionItem> = {
    equalizeColumns: {
      type: "button",
      label: "Equalize columns",
      icon: "ArrowsInLineHorizontal",
      disabled: () => $handle.cellResizing().equalizeColumns.disabled,
      checked: () => $handle.cellResizing().equalizeColumns.checked,
      info: () => undefined,
      onClick: () => handle.changeCellResizing("equalizeColumns"),
    },
    minimizeRows: {
      type: "button",
      label: "Minimize rows",
      icon: "ArrowsInLineVertical",
      disabled: () => $handle.cellResizing().minimizeRows.disabled,
      checked: () => $handle.cellResizing().minimizeRows.checked,
      info: () => undefined,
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
      icon: "Eraser",
      disabled: () => $handle.clearContents().disabled,
      checked: () => $handle.clearContents().checked,
      info: () => undefined,
      onClick: () => handle.clear(),
    });
  }

  return items;
};
