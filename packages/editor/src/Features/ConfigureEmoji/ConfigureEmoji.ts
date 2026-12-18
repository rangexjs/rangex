import { handleCaretMenuAppearance, handleCaretMenuNavigation } from "../_Utilities";
import { getEmojiQuery } from "./_Utilities";
import type { ConfigureEmojiParams } from "./ConfigureEmoji-types";
import { handleEmojiAutoComplete } from "./HandleEmojiAutoComplete";
import { handleEmojiSelect } from "./HandleEmojiSelect";

/*
 * Wires up the emoji feature: shortcode selection, colon-triggered auto-complete and the
 * caret menu that surfaces matching emoji while typing a shortcode. Returns a cleanup function.
 */
export const configureEmoji = ({ configPort, editorAPI, editorStore }: ConfigureEmojiParams) => {
  const selectCleanup = handleEmojiSelect({
    configPort,
    editorAPI,
  });

  const autoCompleteCleanup = handleEmojiAutoComplete({
    configPort,
    editorAPI,
  });

  const caretMenuCleanup = handleCaretMenuAppearance({
    port: configPort.caretMenu,
    editorAPI,
    editorStore,
    getQuery: ({ editorAPI, fromText, fromOffset }) =>
      getEmojiQuery({
        editorAPI,
        fromText,
        fromOffset,
        hasClosingColon: false,
      }),
  });

  const caretMenuNavigationCleanup = handleCaretMenuNavigation({
    port: configPort.caretMenu,
    editorAPI,
  });

  return () => {
    selectCleanup();
    autoCompleteCleanup();
    caretMenuCleanup();
    caretMenuNavigationCleanup();
  };
};
