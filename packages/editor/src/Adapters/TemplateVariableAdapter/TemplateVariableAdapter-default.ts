import type { CaretMenuOptions } from "../_Utilities";
import type { QuickActionsElementOptions } from "./TemplateVariableAdapter-types";

export const defaultQuickActionsElementOptions: Required<QuickActionsElementOptions> = {
  getAnchorStyle: (anchorNames) => ({
    "position-anchor": anchorNames.inline,
    top: "calc(anchor(bottom) + 4px)",
    left: "anchor(left)",
  }),
  hideDelayMs: 100,
};

export const defaultCaretMenuOptions: Required<CaretMenuOptions> = {
  gap: 8,
};
