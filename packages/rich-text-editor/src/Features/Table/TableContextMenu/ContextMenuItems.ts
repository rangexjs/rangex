import type {
  TableCellResizingAction,
  TableInsertDeleteAction,
  TablePublicHandle,
  TableVerticalAlignmentAction,
} from "@rangex/editor/table";
import type { ReactiveTableHandle } from "@rangex/solid";

import type { IconName } from "#ui";

export interface ActionItem {
  type: "button";
  label: string;
  icon: IconName;
  disabled: () => boolean;
  checked: () => boolean | undefined;
  onClick: () => void;
}

export interface SubmenuItem {
  type: "submenu";
  label: string;
  items: ContextMenuItem[];
}

export type ContextMenuItem = ActionItem | SubmenuItem;

export interface CreateContextMenuItemsParams {
  handle: TablePublicHandle;
  $handle: ReactiveTableHandle;
}

const insertActions: TableInsertDeleteAction[] = [
  "insertRowAbove",
  "insertRowBelow",
  "insertColumnLeft",
  "insertColumnRight",
];

const deleteActions: TableInsertDeleteAction[] = ["deleteRow", "deleteColumn"];

const insertDeleteLabel: Record<TableInsertDeleteAction, string> = {
  insertRowAbove: "Insert row above",
  insertRowBelow: "Insert row below",
  insertColumnLeft: "Insert column left",
  insertColumnRight: "Insert column right",
  deleteRow: "Delete row",
  deleteColumn: "Delete column",
};

const insertDeleteIcon: Record<TableInsertDeleteAction, IconName> = {
  insertRowAbove: "TableInsertAbove",
  insertRowBelow: "TableInsertBelow",
  insertColumnLeft: "TableInsertLeft",
  insertColumnRight: "TableInsertRight",
  deleteRow: "TableDeleteRow",
  deleteColumn: "TableDeleteCol",
};

const verticalAlignmentActions: TableVerticalAlignmentAction[] = ["start", "center", "end"];

const verticalAlignmentLabel: Record<TableVerticalAlignmentAction, string> = {
  start: "Top",
  center: "Middle",
  end: "Bottom",
};

const verticalAlignmentIcon: Record<TableVerticalAlignmentAction, IconName> = {
  start: "AlignTopSimple",
  center: "AlignCenterVerticalSimple",
  end: "AlignBottomSimple",
};

const cellResizingActions: TableCellResizingAction[] = ["equalizeColumns", "minimizeRows"];

const cellResizingLabel: Record<TableCellResizingAction, string> = {
  equalizeColumns: "Equalize columns",
  minimizeRows: "Minimize rows",
};

const cellResizingIcon: Record<TableCellResizingAction, IconName> = {
  equalizeColumns: "ArrowsInLineHorizontal",
  minimizeRows: "ArrowsInLineVertical",
};

interface CreateInsertDeleteItemParams extends CreateContextMenuItemsParams {
  action: TableInsertDeleteAction;
}

const createInsertDeleteItem = ({
  action,
  handle,
  $handle,
}: CreateInsertDeleteItemParams): ActionItem => {
  const insertDeleteItem: ActionItem = {
    type: "button",
    label: insertDeleteLabel[action],
    icon: insertDeleteIcon[action],
    disabled: () => $handle.insertDelete()[action].disabled,
    checked: () => $handle.insertDelete()[action].checked,
    onClick: () => handle.changeInsertDelete(action),
  };

  return insertDeleteItem;
};

export const createContextMenuItems = ({
  handle,
  $handle,
}: CreateContextMenuItemsParams): ContextMenuItem[] => {
  const mergeSelectedItem: ActionItem = {
    type: "button",
    label: "Merge selected",
    icon: "TableCellMerge",
    disabled: () => $handle.mergeSplit().mergeSelected.disabled,
    checked: () => $handle.mergeSplit().mergeSelected.checked,
    onClick: () => handle.changeMergeSplit("mergeSelected"),
  };

  const splitFullyItem: ActionItem = {
    type: "button",
    label: "Split fully",
    icon: "TableCellSplit",
    disabled: () => $handle.mergeSplit().splitFully.disabled,
    checked: () => $handle.mergeSplit().splitFully.checked,
    onClick: () => handle.changeMergeSplit("splitFully"),
  };

  const insertItems = insertActions.map((action) =>
    createInsertDeleteItem({ action, handle, $handle }),
  );

  const deleteItems = deleteActions.map((action) =>
    createInsertDeleteItem({ action, handle, $handle }),
  );

  const verticalAlignmentItems = verticalAlignmentActions.map((action): ActionItem => ({
    type: "button",
    label: verticalAlignmentLabel[action],
    icon: verticalAlignmentIcon[action],
    disabled: () => $handle.verticalAlignment()[action].disabled,
    checked: () => $handle.verticalAlignment()[action].checked,
    onClick: () => handle.changeVerticalAlignment(action),
  }));

  const cellResizingItems = cellResizingActions.map((action): ActionItem => ({
    type: "button",
    label: cellResizingLabel[action],
    icon: cellResizingIcon[action],
    disabled: () => $handle.cellResizing()[action].disabled,
    checked: () => $handle.cellResizing()[action].checked,
    onClick: () => handle.changeCellResizing(action),
  }));

  const clearContentsItem: ActionItem = {
    type: "button",
    label: "Clear contents",
    icon: "Eraser",
    disabled: () => $handle.clearContents().disabled,
    checked: () => $handle.clearContents().checked,
    onClick: () => handle.clear(),
  };

  const items: ContextMenuItem[] = [
    mergeSelectedItem,
    splitFullyItem,
    ...insertItems,
    { type: "submenu", label: "Vertical alignment", items: verticalAlignmentItems },
    ...cellResizingItems,
    clearContentsItem,
    ...deleteItems,
  ];

  return items;
};
