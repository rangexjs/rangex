import type { LineHandlerOptions } from "./LineHandlerAdapter-types";

export const defaultLineHandlerOptions: Required<LineHandlerOptions> = {
  // Left of the Line, aligned with its top
  getAnchorStyle: (anchorNames) => ({
    "position-anchor": anchorNames.line,
    top: "anchor(top)",
    right: "calc(anchor(left) + 8px)",
  }),
  hideDelayMs: 100,
};
