import type { BlockResizeOptions, QuickActionsElementOptions } from "./ImageAdapter-types";

export const defaultQuickActionsElementOptions: Required<QuickActionsElementOptions> = {
  getAnchorStyle: (anchorNames) => ({
    "position-anchor": anchorNames.img,
    top: "calc(anchor(top) + 4px)",
    right: "calc(anchor(right) + 4px)",
  }),
  hideDelayMs: 100,
};

export const defaultBlockResizeOptions: Required<BlockResizeOptions> = {
  getAnchorStyle: (anchorNames) => ({
    "position-anchor": anchorNames.img,
    "position-area": "center",
    width: "calc(anchor-size(width) - 32px)",
    height: "anchor-size(height)",
  }),
  hideDelayMs: 100,
};
