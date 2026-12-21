import type { BlockResizeOptions, QuickActionsElementOptions } from "./EmbedAdapter-types";

export const defaultQuickActionsElementOptions: Required<QuickActionsElementOptions> = {
  getAnchorStyle: (anchorNames) => ({
    "position-anchor": anchorNames.iframe,
    top: "calc(anchor(top) + 4px)",
    right: "calc(anchor(right) + 4px)",
  }),
  hideDelayMs: 100,
};

export const defaultBlockResizeOptions: Required<BlockResizeOptions> = {
  getAnchorStyle: (anchorNames) => ({
    "position-anchor": anchorNames.iframe,
    "position-area": "center",
    width: "calc(anchor-size(width) - 32px)",
    height: "anchor-size(height)",
  }),
  hideDelayMs: 100,
};
