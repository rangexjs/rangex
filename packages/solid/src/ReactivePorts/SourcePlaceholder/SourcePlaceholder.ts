import type { SourcePlaceholderPublicPort } from "@rangex/editor/source-placeholder";

import { createStateAccessor, type PreserveUndefined } from "../../_Utilities";
import type { ReactiveSourcePlaceholderPort } from "./SourcePlaceholder-types";

export const SourcePlaceholder = <T extends SourcePlaceholderPublicPort | undefined>(
  publicPort: T,
): PreserveUndefined<T, ReactiveSourcePlaceholderPort> => {
  if (!publicPort) {
    return undefined as PreserveUndefined<T, ReactiveSourcePlaceholderPort>;
  }

  const port: ReactiveSourcePlaceholderPort = {
    canInsert: createStateAccessor(publicPort.canInsert),
  };

  return port as PreserveUndefined<T, ReactiveSourcePlaceholderPort>;
};
