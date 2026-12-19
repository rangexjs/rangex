import type { QuickActionsElementOptions } from "./MentionAdapter-types";

export const defaultQuickActionsElementOptions: Required<QuickActionsElementOptions> = {
  getAnchorStyle: (anchorNames) => ({
    "position-anchor": anchorNames.inline,
    top: "calc(anchor(bottom) + 4px)",
    left: "anchor(left)",
  }),
  hideDelayMs: 100,
};
