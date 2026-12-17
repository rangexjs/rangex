import type { FormattingPublicPort } from "@rangex/editor/formatting";

import { createStateAccessor } from "../../_Utilities";
import type { FromFormattingToReactivePort, ReactiveFormattingToggleButton } from "./_Utilities";

export const Superscript = <T extends FormattingPublicPort | undefined>(
  formatting: T,
): FromFormattingToReactivePort<T, ReactiveFormattingToggleButton> => {
  if (!formatting) {
    return undefined as FromFormattingToReactivePort<T, ReactiveFormattingToggleButton>;
  }

  const state = createStateAccessor(formatting.superscript);

  const port: ReactiveFormattingToggleButton = {
    checked: () => state().checked,
    pressed: () => state().pressed,
    disabled: () => state().disabled,
  };

  return port as FromFormattingToReactivePort<T, ReactiveFormattingToggleButton>;
};
