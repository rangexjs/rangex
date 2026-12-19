import type { QuickActionsElementOptions } from "./AudioAdapter-types";

export const defaultQuickActionsElementOptions: Required<QuickActionsElementOptions> = {
  anchorStyle: (anchorNames) => ({
    "position-anchor": anchorNames.block,
    bottom: "calc(anchor(top) + 4px)",
    right: "anchor(right)",
  }),
  hideDelayMs: 100,
};
