import type { FormattingState, FormattingToggleState } from "../FormattingAdapter-types";

export interface CreateToggleButtonParams {
  toggleState: FormattingToggleState;
}

export interface CreateSelectionStylesParams {
  formatting: FormattingState;
}
