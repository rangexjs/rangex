import type { BlockResizeOptions, QuickActionsElementOptions } from "./AudioAdapter-types";

export const defaultQuickActionsElementOptions: Required<QuickActionsElementOptions> = {
  getAnchorStyle: (anchorNames) => ({
    "position-anchor": anchorNames.block,
    bottom: "calc(anchor(top) + 4px)",
    right: "anchor(right)",
  }),
  hideDelayMs: 100,
};

export const defaultBlockResizeOptions: Required<BlockResizeOptions> = {
  getAnchorStyle: (anchorNames) => ({
    "position-anchor": anchorNames.audio,
    "position-area": "center",
    width: "anchor-size(width)",
    height: "anchor-size(height)",
  }),
  hideDelayMs: 100,
};
