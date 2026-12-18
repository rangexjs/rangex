import type { EmbedPublicHandle } from "@rangex/editor/embed";

import { createStateAccessor } from "../../../_Utilities";
import type { ReactiveEmbedHandle } from "./EmbedHandle-types";

export const EmbedHandle = (publicHandle: EmbedPublicHandle): ReactiveEmbedHandle => {
  const handle: ReactiveEmbedHandle = {
    domAttrs: createStateAccessor(publicHandle.domAttrs),
    align: createStateAccessor(publicHandle.align),
    captionEnabled: createStateAccessor(publicHandle.captionEnabled),
    captionPosition: createStateAccessor(publicHandle.captionPosition),
    quickActionsOpen: createStateAccessor(publicHandle.quickActionsOpen),
  };

  return handle;
};
