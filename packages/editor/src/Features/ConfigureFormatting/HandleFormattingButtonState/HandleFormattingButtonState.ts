import { getFormattingButtonState } from "#engine-links";

import type {
  GetFormattingStateParams,
  GetFormattingStateResult,
  HandleFormattingButtonStateParams,
} from "./HandleFormattingButtonState-types";

/*
 * Reads the formatting buttons' state from the selection's current format styles.
 */
const getFormattingState = ({ editorAPI }: GetFormattingStateParams): GetFormattingStateResult => {
  const selectionFormatStyles = editorAPI.getSelectionFormatStyles();

  const formattingState = getFormattingButtonState({ selectionFormatStyles });

  return formattingState;
};

/*
 * Binds the formatting buttons' state to the selection's format styles, recomputed whenever they change. Returns a
 * cleanup function.
 */
export const handleFormattingButtonState = ({
  configPort,
  editorAPI,
  editorStore,
}: HandleFormattingButtonStateParams) => {
  const formattingCleanup = configPort.bindSelectionStyles({
    compute: () => {
      const formattingState = getFormattingState({ editorAPI });

      return formattingState;
    },
    sources: [editorStore.selectionStyles],
  });

  return () => {
    formattingCleanup();
  };
};
