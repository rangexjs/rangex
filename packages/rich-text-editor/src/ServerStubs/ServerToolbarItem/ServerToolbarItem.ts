import type { ToolbarItem } from "#toolbar";

/**
 * The server stand-in for every toolbar button, so toolbars can be built in code that also runs on the server.
 */
export const serverToolbarItem: ToolbarItem = {
  component: () => null,
  isAvailable: () => false,
};
