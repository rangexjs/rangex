import type { ImagePublicHandle } from "@rangex/editor/image";

import { createStateAccessor } from "../../../_Utilities";
import type { ReactiveImageHandle } from "./ImageHandle-types";

export const ImageHandle = (publicHandle: ImagePublicHandle): ReactiveImageHandle => {
  const handle: ReactiveImageHandle = {
    domAttrs: createStateAccessor(publicHandle.domAttrs),
    align: createStateAccessor(publicHandle.align),
    captionEnabled: createStateAccessor(publicHandle.captionEnabled),
    captionPosition: createStateAccessor(publicHandle.captionPosition),
    quickActionsOpen: createStateAccessor(publicHandle.quickActionsOpen),
  };

  return handle;
};
