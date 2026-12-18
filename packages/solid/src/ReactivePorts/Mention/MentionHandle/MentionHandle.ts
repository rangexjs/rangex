import type { MentionPublicHandle } from "@rangex/editor/mention";

import { createStateAccessor } from "../../../_Utilities";
import type { ReactiveMentionHandle } from "./MentionHandle-types";

export const MentionHandle = (publicHandle: MentionPublicHandle): ReactiveMentionHandle => {
  const handle: ReactiveMentionHandle = {
    userId: createStateAccessor(publicHandle.userId),
    displayText: createStateAccessor(publicHandle.displayText),
    quickActionsOpen: createStateAccessor(publicHandle.quickActionsOpen),
  };

  return handle;
};
