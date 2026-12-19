import type { InlineMenuElementOptions } from "./LinkAdapter-types";

export const defaultInlineMenuElementOptions: Required<InlineMenuElementOptions> = {
  getAnchorStyle: (anchorNames) => ({
    "position-anchor": anchorNames.inline,
    margin: "8px 0px 0px 0px",
    "position-area": "center bottom",
  }),
  openAt: ["click", "after-insertion"],
};
