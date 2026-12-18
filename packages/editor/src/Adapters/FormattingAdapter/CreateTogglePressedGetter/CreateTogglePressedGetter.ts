import type { FormattingTogglePressed } from "../FormattingAdapter-types";
import type {
  CreateTogglePressedGetterParams,
  GetTogglePressedFn,
  GetTogglePressedParams,
} from "./CreateTogglePressedGetter-types";

/*
 * Builds getTogglePressed, which gives the pressed state a toggle sends: forcing it on reports it as off, so it's
 * applied; forcing it off reports it as on, so it's removed. Without force, it's the current pressed state.
 */
export const createTogglePressedGetter = ({
  selectionStylesState,
}: CreateTogglePressedGetterParams): GetTogglePressedFn => {
  const getTogglePressed = ({ key, force }: GetTogglePressedParams): FormattingTogglePressed => {
    if (force === true) {
      return "false";
    }

    if (force === false) {
      return "true";
    }

    const styles = selectionStylesState.get({ fresh: true });

    return styles[key].pressed;
  };

  return getTogglePressed;
};
