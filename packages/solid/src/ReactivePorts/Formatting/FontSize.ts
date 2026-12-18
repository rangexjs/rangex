import type { FormattingPublicPort } from "@rangex/editor/formatting";

import { createStateAccessor } from "../../_Utilities";
import type { FromFormattingToReactivePort, ReactiveFontSizePort } from "./_Utilities";

export const FontSize = <T extends FormattingPublicPort | undefined>(
  formatting: T,
): FromFormattingToReactivePort<T, ReactiveFontSizePort> => {
  if (!formatting) {
    return undefined as FromFormattingToReactivePort<T, ReactiveFontSizePort>;
  }

  const state = createStateAccessor(formatting.fontSize);

  const port: ReactiveFontSizePort = {
    disabled: () => state().disabled,
    hasUnset: () => state().hasUnset,
    values: () => state().values,
  };

  return port as FromFormattingToReactivePort<T, ReactiveFontSizePort>;
};
