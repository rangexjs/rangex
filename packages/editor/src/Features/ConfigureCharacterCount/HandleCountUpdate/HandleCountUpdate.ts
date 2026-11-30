import { contentChangeEventType } from "@rangex/core";

import { getRootPlainText } from "#engine-links";

import type { HandleCountUpdateParams } from "./HandleCountUpdate-types";

/*
 * Counts the editor's characters and words once on setup, as the initial content doesn't fire a content change, then
 * again after every content change.
 */
export const handleCountUpdate = ({ configPort, editorAPI }: HandleCountUpdateParams) => {
  const updateCount = () => {
    const text = getRootPlainText({ editorAPI });

    const characters = configPort.countCharacters(text);
    const words = configPort.countWords(text);

    configPort.updateState({ characters, words });
  };

  updateCount();

  const unsubscribe = editorAPI.subscribeEditorEvent({
    type: contentChangeEventType,
    callback: () => {
      updateCount();
    },
  });

  return () => {
    unsubscribe();
  };
};
