import type { CodeBlockPublicPort } from "@rangex/editor/code-block";

import { createStateAccessor, type PreserveUndefined } from "../../_Utilities";
import type { ReactiveCodeBlockPort } from "./CodeBlock-types";

export const CodeBlock = <T extends CodeBlockPublicPort | undefined>(
  publicPort: T,
): PreserveUndefined<T, ReactiveCodeBlockPort> => {
  if (!publicPort) {
    return undefined as PreserveUndefined<T, ReactiveCodeBlockPort>;
  }

  const port: ReactiveCodeBlockPort = {
    canInsert: createStateAccessor(publicPort.canInsert),
    canWrap: createStateAccessor(publicPort.canWrap),
    isSelectionActive: createStateAccessor(publicPort.isSelectionActive),
  };

  return port as PreserveUndefined<T, ReactiveCodeBlockPort>;
};
