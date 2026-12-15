import type { VideoPublicHandle } from "@rangex/editor/video";

import { createStateAccessor } from "../../../_Utilities";
import type { ReactiveVideoHandle } from "./VideoHandle-types";

export const VideoHandle = (publicHandle: VideoPublicHandle): ReactiveVideoHandle => {
  const handle: ReactiveVideoHandle = {
    domAttrs: createStateAccessor(publicHandle.domAttrs),
    align: createStateAccessor(publicHandle.align),
    captionEnabled: createStateAccessor(publicHandle.captionEnabled),
    captionPosition: createStateAccessor(publicHandle.captionPosition),
    quickActionsOpen: createStateAccessor(publicHandle.quickActionsOpen),
  };

  return handle;
};
