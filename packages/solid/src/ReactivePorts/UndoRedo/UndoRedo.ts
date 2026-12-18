import type { UndoRedoPublicPort } from "@rangex/editor/undo-redo";

import { createStateAccessor, type PreserveUndefined } from "../../_Utilities";
import type { ReactiveUndoRedoPort } from "./UndoRedo-types";

export const UndoRedo = <T extends UndoRedoPublicPort | undefined>(
  publicPort: T,
): PreserveUndefined<T, ReactiveUndoRedoPort> => {
  if (!publicPort) {
    return undefined as PreserveUndefined<T, ReactiveUndoRedoPort>;
  }

  const port: ReactiveUndoRedoPort = {
    canStepBack: createStateAccessor(publicPort.canStepBack),
    canStepForward: createStateAccessor(publicPort.canStepForward),
  };

  return port as PreserveUndefined<T, ReactiveUndoRedoPort>;
};
