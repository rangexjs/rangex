import type {
  ContextMenuElementOptions,
  EdgeHandleElementOptions,
  GripElementOptions,
  QuickActionsElementOptions,
  TouchCellSelectElementOptions,
} from "./TableAdapter-types";

export const defaultQuickActionsElementOptions: Required<QuickActionsElementOptions> = {
  getAnchorStyle: (anchorNames) => ({
    "position-anchor": anchorNames.table,
    right: "anchor(right)",
    bottom: `calc(anchor(${anchorNames.block} top) + 4px)`,
  }),
  hideDelayMs: 300,
};

export const defaultEdgeHandleElementOptions: Required<EdgeHandleElementOptions> = {
  // On the table's bottom edge, as wide as the table, but within the block's edges when the table overflows it
  getRowAnchorStyle: (anchorNames) => ({
    "position-anchor": anchorNames.block,
    top: `anchor(${anchorNames.table} bottom)`,
    left: `max(anchor(${anchorNames.table} left), anchor(${anchorNames.block} left))`,
    right: `max(anchor(${anchorNames.table} right), anchor(${anchorNames.block} right))`,
  }),
  // On the table's right edge, but at the block's edge when the table overflows it
  getColAnchorStyle: (anchorNames) => ({
    "position-anchor": anchorNames.block,
    top: `anchor(${anchorNames.table} top)`,
    bottom: `anchor(${anchorNames.table} bottom)`,
    left: `min(anchor(${anchorNames.table} right), anchor(${anchorNames.block} right))`,
  }),
  hideDelayMs: 300,
};

export const defaultGripElementOptions: Required<GripElementOptions> = {
  // Left of the row, centered on it, but at the block's left edge when the table overflows it
  getRowAnchorStyle: (anchorNames) => ({
    "position-anchor": anchorNames.block,
    top: `anchor(${anchorNames.firstCell} top)`,
    bottom: `anchor(${anchorNames.lastCell} bottom)`,
    right: `min(anchor(${anchorNames.firstCell} left), anchor(${anchorNames.block} left))`,
    "align-self": "center",
  }),
  // Above the column, centered on it, but within the block's edges when the table overflows it
  getColAnchorStyle: (anchorNames) => ({
    "position-anchor": anchorNames.block,
    top: `anchor(${anchorNames.firstCell} top)`,
    left: `max(anchor(${anchorNames.firstCell} left), anchor(${anchorNames.block} left))`,
    right: `max(anchor(${anchorNames.lastCell} right), anchor(${anchorNames.block} right))`,
    "justify-self": "center",
  }),
  hideDelayMs: 300,
};

export const defaultContextMenuElementOptions: Required<ContextMenuElementOptions> = {
  // Inside the TableCell's right edge, centered on it vertically
  getAnchorStyle: (anchorNames) => ({
    "position-anchor": anchorNames.tableCell,
    "align-self": "anchor-center",
    right: "anchor(right)",
  }),
};

export const defaultTouchCellSelectElementOptions: Required<TouchCellSelectElementOptions> = {
  // Covers the TableCell
  getAnchorStyle: (anchorNames) => ({
    "position-anchor": anchorNames.tableCell,
    top: "anchor(top)",
    right: "anchor(right)",
    bottom: "anchor(bottom)",
    left: "anchor(left)",
  }),
};
