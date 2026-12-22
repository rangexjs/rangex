import type { SourcePlaceholderPublicHandle } from "@rangex/editor/source-placeholder";

import { createStateAccessor } from "../../../_Utilities";
import type { ReactiveSourcePlaceholderHandle } from "./SourcePlaceholderHandle-types";

export const SourcePlaceholderHandle = (
  publicHandle: SourcePlaceholderPublicHandle,
): ReactiveSourcePlaceholderHandle => {
  const handle: ReactiveSourcePlaceholderHandle = {
    dragActive: createStateAccessor(publicHandle.dragActive),
  };

  return handle;
};
