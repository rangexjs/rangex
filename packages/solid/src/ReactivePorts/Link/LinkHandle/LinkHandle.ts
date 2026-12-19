import type { LinkPublicHandle } from "@rangex/editor/link";

import { createStateAccessor } from "../../../_Utilities";
import type { ReactiveLinkHandle } from "./LinkHandle-types";

export const LinkHandle = (publicHandle: LinkPublicHandle): ReactiveLinkHandle => {
  const handle: ReactiveLinkHandle = {
    domAttrs: createStateAccessor(publicHandle.domAttrs),
    displayText: createStateAccessor(publicHandle.displayText),
    inlineMenuOpen: createStateAccessor(publicHandle.inlineMenuOpen),
  };

  return handle;
};
