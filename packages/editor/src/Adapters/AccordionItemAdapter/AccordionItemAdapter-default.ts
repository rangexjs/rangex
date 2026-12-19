import type { QuickActionsElementOptions } from "./AccordionItemAdapter-types";

export const defaultQuickActionsElementOptions: Required<QuickActionsElementOptions> = {
  getAnchorStyle: (anchorNames) => ({
    "position-anchor": anchorNames.block,
    top: "calc(anchor(top) + 4px)",
    right: "calc(anchor(right) + 4px)",
  }),
  hideDelayMs: 100,
};
