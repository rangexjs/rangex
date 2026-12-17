import type { FormattingPublicPort } from "@rangex/editor/formatting";

import { createStateAccessor } from "../../_Utilities";
import type { FromFormattingToReactivePort, ReactiveRemoveFormatPort } from "./_Utilities";

export const RemoveFormat = <T extends FormattingPublicPort | undefined>(
  formatting: T,
): FromFormattingToReactivePort<T, ReactiveRemoveFormatPort> => {
  if (!formatting) {
    return undefined as FromFormattingToReactivePort<T, ReactiveRemoveFormatPort>;
  }

  const removeLine = createStateAccessor(formatting.removeLine);
  const removeText = createStateAccessor(formatting.removeText);

  const port: ReactiveRemoveFormatPort = {
    disabled: () => removeLine().disabled && removeText().disabled,
  };

  return port as FromFormattingToReactivePort<T, ReactiveRemoveFormatPort>;
};
