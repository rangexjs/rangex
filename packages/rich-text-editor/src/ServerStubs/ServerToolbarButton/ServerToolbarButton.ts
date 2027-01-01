import type { ToolbarButtonItem } from "#toolbar";

/**
 * The server stand-in for every toolbar button, so toolbars can be built in code that also runs on the server.
 */
export const serverToolbarButton: ToolbarButtonItem = {
  type: "button",
  component: () => null,
  isAvailable: () => false,
};
