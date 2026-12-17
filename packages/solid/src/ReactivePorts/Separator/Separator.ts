import type { SeparatorPublicPort } from "@rangex/editor/separator";

import { createStateAccessor, type PreserveUndefined } from "../../_Utilities";
import type { ReactiveSeparatorPort } from "./Separator-types";

export const Separator = <T extends SeparatorPublicPort | undefined>(
  publicPort: T,
): PreserveUndefined<T, ReactiveSeparatorPort> => {
  if (!publicPort) {
    return undefined as PreserveUndefined<T, ReactiveSeparatorPort>;
  }

  const port: ReactiveSeparatorPort = {
    canInsert: createStateAccessor(publicPort.canInsert),
  };

  return port as PreserveUndefined<T, ReactiveSeparatorPort>;
};
