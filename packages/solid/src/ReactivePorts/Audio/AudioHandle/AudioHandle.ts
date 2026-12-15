import type { AudioPublicHandle } from "@rangex/editor/audio";

import { createStateAccessor } from "../../../_Utilities";
import type { ReactiveAudioHandle } from "./AudioHandle-types";

export const AudioHandle = (publicHandle: AudioPublicHandle): ReactiveAudioHandle => {
  const handle: ReactiveAudioHandle = {
    domAttrs: createStateAccessor(publicHandle.domAttrs),
    align: createStateAccessor(publicHandle.align),
    captionEnabled: createStateAccessor(publicHandle.captionEnabled),
    captionPosition: createStateAccessor(publicHandle.captionPosition),
    quickActionsOpen: createStateAccessor(publicHandle.quickActionsOpen),
  };

  return handle;
};
