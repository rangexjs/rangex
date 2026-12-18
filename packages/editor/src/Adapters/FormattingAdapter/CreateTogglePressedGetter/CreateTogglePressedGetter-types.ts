import type { DerivedState } from "#utilities";

import type {
  FormattingSelectionStyles,
  FormattingToggleKey,
  FormattingTogglePressed,
} from "../FormattingAdapter-types";

export interface GetTogglePressedParams {
  key: FormattingToggleKey;
  force: boolean | undefined;
}

export type GetTogglePressedFn = (params: GetTogglePressedParams) => FormattingTogglePressed;

export interface CreateTogglePressedGetterParams {
  selectionStylesState: DerivedState<FormattingSelectionStyles>;
}
