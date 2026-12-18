import type { FormattingPublicPort } from "@rangex/editor/formatting";

import { createStateAccessor } from "../../_Utilities";
import type { FromFormattingToReactivePort, ReactiveLineLocalNamePort } from "./_Utilities";

export const LineLocalName = <T extends FormattingPublicPort | undefined>(
  formatting: T,
): FromFormattingToReactivePort<T, ReactiveLineLocalNamePort> => {
  if (!formatting) {
    return undefined as FromFormattingToReactivePort<T, ReactiveLineLocalNamePort>;
  }

  const state = createStateAccessor(formatting.lineLocalName);

  const port: ReactiveLineLocalNamePort = {
    disabled: () => state().disabled,
    values: () => state().values,
  };

  return port as FromFormattingToReactivePort<T, ReactiveLineLocalNamePort>;
};
