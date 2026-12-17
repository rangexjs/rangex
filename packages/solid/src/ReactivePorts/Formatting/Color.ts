import type { FormattingPublicPort } from "@rangex/editor/formatting";

import { createStateAccessor } from "../../_Utilities";
import type { FromFormattingToReactivePort, ReactiveColorPort } from "./_Utilities";

export const Color = <T extends FormattingPublicPort | undefined>(
  formatting: T,
): FromFormattingToReactivePort<T, ReactiveColorPort> => {
  if (!formatting) {
    return undefined as FromFormattingToReactivePort<T, ReactiveColorPort>;
  }

  const state = createStateAccessor(formatting.color);

  const port: ReactiveColorPort = {
    disabled: () => state().disabled,
    values: () => state().values,
  };

  return port as FromFormattingToReactivePort<T, ReactiveColorPort>;
};
