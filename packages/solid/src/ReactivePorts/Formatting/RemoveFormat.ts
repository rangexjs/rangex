import type { FormattingPublicPort } from "@rangex/editor/formatting";

import { createStateAccessor } from "../../_Utilities";
import type { FromFormattingToReactivePort, ReactiveRemoveFormatPort } from "./_Utilities";

export const RemoveFormat = <T extends FormattingPublicPort | undefined>(
  formatting: T,
): FromFormattingToReactivePort<T, ReactiveRemoveFormatPort> => {
  if (!formatting) {
    return undefined as FromFormattingToReactivePort<T, ReactiveRemoveFormatPort>;
  }

  const lineFormat = createStateAccessor(formatting.lineFormat);
  const textFormat = createStateAccessor(formatting.textFormat);

  const port: ReactiveRemoveFormatPort = {
    disabled: () => lineFormat().disabled && textFormat().disabled,
  };

  return port as FromFormattingToReactivePort<T, ReactiveRemoveFormatPort>;
};
