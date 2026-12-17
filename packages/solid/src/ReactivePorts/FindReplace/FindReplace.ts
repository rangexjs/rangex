import type { FindReplacePublicPort } from "@rangex/editor/find-replace";

import { createStateAccessor, type PreserveUndefined } from "../../_Utilities";
import type { ReactiveFindReplacePort } from "./FindReplace-types";

export const FindReplace = <T extends FindReplacePublicPort | undefined>(
  publicPort: T,
): PreserveUndefined<T, ReactiveFindReplacePort> => {
  if (!publicPort) {
    return undefined as PreserveUndefined<T, ReactiveFindReplacePort>;
  }

  const port: ReactiveFindReplacePort = {
    currentIndex: createStateAccessor(publicPort.currentIndex),
    results: createStateAccessor(publicPort.results),
  };

  return port as PreserveUndefined<T, ReactiveFindReplacePort>;
};
