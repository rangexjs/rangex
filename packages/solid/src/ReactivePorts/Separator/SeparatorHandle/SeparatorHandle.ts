import type { SeparatorPublicHandle } from "@rangex/editor/separator";

import { createStateAccessor } from "../../../_Utilities";
import type { ReactiveSeparatorHandle } from "./SeparatorHandle-types";

export const SeparatorHandle = (publicHandle: SeparatorPublicHandle): ReactiveSeparatorHandle => {
  const handle: ReactiveSeparatorHandle = {
    quickActionsOpen: createStateAccessor(publicHandle.quickActionsOpen),
  };

  return handle;
};
