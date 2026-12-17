import type { FormattingPublicPort } from "@rangex/editor/formatting";

import { createStateAccessor } from "../../_Utilities";
import type { FromFormattingToReactivePort, ReactiveBackgroundColorPort } from "./_Utilities";

export const BackgroundColor = <T extends FormattingPublicPort | undefined>(
  formatting: T,
): FromFormattingToReactivePort<T, ReactiveBackgroundColorPort> => {
  if (!formatting) {
    return undefined as FromFormattingToReactivePort<T, ReactiveBackgroundColorPort>;
  }

  const state = createStateAccessor(formatting.backgroundColor);

  const port: ReactiveBackgroundColorPort = {
    disabled: () => state().disabled,
    values: () => state().values,
  };

  return port as FromFormattingToReactivePort<T, ReactiveBackgroundColorPort>;
};
