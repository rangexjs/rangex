import type { ReadOnlyPublicPort } from "@rangex/editor/read-only";

import { createStateAccessor, type PreserveUndefined } from "../../_Utilities";
import type { ReactiveReadOnlyPort } from "./ReadOnly-types";

export const ReadOnly = <T extends ReadOnlyPublicPort | undefined>(
  publicPort: T,
): PreserveUndefined<T, ReactiveReadOnlyPort> => {
  if (!publicPort) {
    return undefined as PreserveUndefined<T, ReactiveReadOnlyPort>;
  }

  const port: ReactiveReadOnlyPort = {
    enabled: createStateAccessor(publicPort.enabled),
  };

  return port as PreserveUndefined<T, ReactiveReadOnlyPort>;
};
