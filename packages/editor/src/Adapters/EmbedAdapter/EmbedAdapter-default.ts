import type { BlockResizeOptions, QuickActionsElementOptions } from "./EmbedAdapter-types";

export const defaultQuickActionsElementOptions: Required<QuickActionsElementOptions> = {
  // Above the embed, as it would cover the iframe's own controls inside it
  getAnchorStyle: (anchorNames) => ({
    "position-anchor": anchorNames.block,
    bottom: "calc(anchor(top) + 4px)",
    right: "anchor(right)",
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
