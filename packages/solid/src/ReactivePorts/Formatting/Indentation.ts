import type { FormattingPublicPort } from "@rangex/editor/formatting";

import { createStateAccessor } from "../../_Utilities";
import type { FromFormattingToReactivePort, ReactiveIndentationPort } from "./_Utilities";

export const Indentation = <T extends FormattingPublicPort | undefined>(
  formatting: T,
): FromFormattingToReactivePort<T, ReactiveIndentationPort> => {
  if (!formatting) {
    return undefined as FromFormattingToReactivePort<T, ReactiveIndentationPort>;
  }

  const state = createStateAccessor(formatting.indentation);

  const port: ReactiveIndentationPort = {
    disabled: () => state().disabled,
    hasUnset: () => state().hasUnset,
    values: () => state().values,
  };

  return port as FromFormattingToReactivePort<T, ReactiveIndentationPort>;
};
