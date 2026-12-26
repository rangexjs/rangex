import type { ComponentDropdownEntry } from "#toolbar";

import { createClientOnlyFn } from "../CreateClientOnlyFn";

/**
 * The server stand-in for every component dropdown entry, so toolbars can be built in code that also runs on the server.
 */
export const serverComponentDropdownEntry: ComponentDropdownEntry = {
  createOption: createClientOnlyFn("createOption"),
  isAvailable: () => false,
};
