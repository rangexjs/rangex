import type { BlockResizeOptions, QuickActionsElementOptions } from "./VideoAdapter-types";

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
    "position-anchor": anchorNames.video,
    "position-area": "center",
    width: "calc(anchor-size(width) - 32px)",
    height: "anchor-size(height)",
  }),
  hideDelayMs: 100,
};
