import type { QuickActionsElementOptions } from "./TableAdapter-types";

export const defaultQuickActionsElementOptions: Required<QuickActionsElementOptions> = {
  anchorStyle: (anchorNames) => ({
    "position-anchor": anchorNames.block,
    bottom: "calc(anchor(top) + 4px)",
    "justify-self": "anchor-center",
  }),
  hideDelayMs: 100,
};
