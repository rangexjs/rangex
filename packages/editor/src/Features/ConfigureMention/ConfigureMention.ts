import { validateMentionParams, validateMentionPartialParams } from "#components/Mention";

import { handleCaretMenuAppearance, handleCaretMenuNavigation } from "../_Utilities";
import { getMentionQuery } from "./_Utilities";
import type { ConfigureMentionParams } from "./ConfigureMention-types";
import { handleMentionSelect } from "./HandleMentionSelect";
import { watchMentionHandles } from "./WatchMentionHandles";

/*
 * Wires up the mention feature: handles mention selection, registers the params' validation, manages the caret
 * menu's appearance while typing an @-query, and gives every mention a handle with its states, unwrap and quick actions.
 * Returns a cleanup function.
 */
export const configureMention = ({
  configPort,
  editorAPI,
  editorStore,
}: ConfigureMentionParams) => {
  configPort.registerValidate(({ userId, displayText }) =>
    validateMentionParams({ userId, displayText }),
  );

  configPort.registerValidatePartial(({ userId, displayText }) =>
    validateMentionPartialParams({ userId, displayText }),
  );

  const selectCleanup = handleMentionSelect({
    configPort,
    editorAPI,
  });

  const caretMenuCleanup = handleCaretMenuAppearance({
    port: configPort.caretMenu,
    editorAPI,
    editorStore,
    getQuery: getMentionQuery,
  });

  const caretMenuNavigationCleanup = handleCaretMenuNavigation({
    port: configPort.caretMenu,
    editorAPI,
  });

  const handlesCleanup = watchMentionHandles({ configPort, editorAPI, editorStore });

  return () => {
    selectCleanup();
    caretMenuCleanup();
    caretMenuNavigationCleanup();
    handlesCleanup();
  };
};
