import { isDeepEqual } from "#utilities";

import type { FormattingField, FormattingSelectionStyles } from "../FormattingAdapter-types";
import type {
  CreateFieldFactoryParams,
  CreateFieldFn,
  CreateFieldParams,
} from "./CreateFieldFactory-types";

/*
 * Builds createField, which makes a field's get/subscribe view over one key of the selection styles state.
 */
export const createFieldFactory = ({
  selectionStylesState,
}: CreateFieldFactoryParams): CreateFieldFn => {
  const createField = <Key extends keyof FormattingSelectionStyles>({
    key,
  }: CreateFieldParams<Key>): FormattingField<FormattingSelectionStyles[Key]> => {
    const field: FormattingField<FormattingSelectionStyles[Key]> = {
      get() {
        const styles = selectionStylesState.get();

        return styles[key];
      },

      subscribe(callback) {
        let notifiedValue = selectionStylesState.get()[key];

        const unsubscribe = selectionStylesState.subscribe((styles) => {
          const value = styles[key];

          if (isDeepEqual(notifiedValue, value)) {
            return;
          }

          notifiedValue = value;

          callback(value);
        });

        return unsubscribe;
      },
    };

    return field;
  };

  return createField;
};
