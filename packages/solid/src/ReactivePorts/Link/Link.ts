import type { LinkPublicPort } from "@rangex/editor/link";

import { createStateAccessor, type PreserveUndefined } from "../../_Utilities";
import type { ReactiveLinkPort } from "./Link-types";

export const Link = <T extends LinkPublicPort | undefined>(
  publicPort: T,
): PreserveUndefined<T, ReactiveLinkPort> => {
  if (!publicPort) {
    return undefined as PreserveUndefined<T, ReactiveLinkPort>;
  }

  const port: ReactiveLinkPort = {
    canInsert: createStateAccessor(publicPort.canInsert),
    selectionActive: createStateAccessor(publicPort.selectionActive),
    selectionMenuOpen: createStateAccessor(publicPort.selectionMenu.open),
  };

  return port as PreserveUndefined<T, ReactiveLinkPort>;
};
