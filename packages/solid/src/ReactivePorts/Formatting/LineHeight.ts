import type { FormattingPublicPort } from "@rangex/editor/formatting";

import { createStateAccessor } from "../../_Utilities";
import type { FromFormattingToReactivePort, ReactiveLineHeightPort } from "./_Utilities";

export const LineHeight = <T extends FormattingPublicPort | undefined>(
  formatting: T,
): FromFormattingToReactivePort<T, ReactiveLineHeightPort> => {
  if (!formatting) {
    return undefined as FromFormattingToReactivePort<T, ReactiveLineHeightPort>;
  }

  const state = createStateAccessor(formatting.lineHeight);

  const port: ReactiveLineHeightPort = {
    disabled: () => state().disabled,
    hasUnset: () => state().hasUnset,
    values: () => state().values,
  };

  return port as FromFormattingToReactivePort<T, ReactiveLineHeightPort>;
};
