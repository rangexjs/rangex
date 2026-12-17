import type { FormattingPublicPort } from "@rangex/editor/formatting";

import { createStateAccessor } from "../../_Utilities";
import type { FromFormattingToReactivePort, ReactiveLineSpacingPort } from "./_Utilities";

export const LineSpacing = <T extends FormattingPublicPort | undefined>(
  formatting: T,
): FromFormattingToReactivePort<T, ReactiveLineSpacingPort> => {
  if (!formatting) {
    return undefined as FromFormattingToReactivePort<T, ReactiveLineSpacingPort>;
  }

  const state = createStateAccessor(formatting.lineSpacing);

  const port: ReactiveLineSpacingPort = {
    disabled: () => state().disabled,
    hasUnset: () => state().hasUnset,
    values: () => state().values,
  };

  return port as FromFormattingToReactivePort<T, ReactiveLineSpacingPort>;
};
