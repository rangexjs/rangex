import type { ConfigureFormattingParams } from "./ConfigureFormatting-types";
import { handleFormattingButtonState } from "./HandleFormattingButtonState";
import { handleFormattingChange } from "./HandleFormattingChange";

/*
 * Wires up inline formatting button state and formatting change handling, returning a cleanup function.
 */
export const configureFormatting = ({
  configPort,
  editorAPI,
  editorStore,
}: ConfigureFormattingParams) => {
  const formattingButtonStateCleanup = handleFormattingButtonState({
    configPort,
    editorAPI,
    editorStore,
  });

  const formattingChangeCleanup = handleFormattingChange({
    configPort,
    editorAPI,
  });

  return () => {
    formattingButtonStateCleanup();
    formattingChangeCleanup();
  };
};
