import type { DerivedState } from "#utilities";

import type { FormattingField, FormattingSelectionStyles } from "../FormattingAdapter-types";

export interface CreateFieldParams<Key extends keyof FormattingSelectionStyles> {
  key: Key;
}

export type CreateFieldFn = <Key extends keyof FormattingSelectionStyles>(
  params: CreateFieldParams<Key>,
) => FormattingField<FormattingSelectionStyles[Key]>;

export interface CreateFieldFactoryParams {
  selectionStylesState: DerivedState<FormattingSelectionStyles>;
}
