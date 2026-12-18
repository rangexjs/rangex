import { getRootPlainText } from "#engine-links";

import type { HandleCountUpdateParams } from "./HandleCountUpdate-types";

/*
 * Binds the character and word counts to the editor's plain text, recomputed after every content change. Returns a
 * cleanup function.
 */
export const handleCountUpdate = ({
  configPort,
  editorAPI,
  editorStore,
}: HandleCountUpdateParams) => {
  const charactersCleanup = configPort.bindCharacters({
    compute: () => {
      const text = getRootPlainText({ editorAPI });

      const characters = configPort.countCharacters(text);

      return characters;
    },
    sources: [editorStore.contentChange],
  });

  const wordsCleanup = configPort.bindWords({
    compute: () => {
      const text = getRootPlainText({ editorAPI });

      const words = configPort.countWords(text);

      return words;
    },
    sources: [editorStore.contentChange],
  });

  return () => {
    wordsCleanup();
    charactersCleanup();
  };
};
