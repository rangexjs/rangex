import type { ConfigureCharacterCountParams } from "./ConfigureCharacterCount-types";
import { handleCountUpdate } from "./HandleCountUpdate";

/*
 * Wires up the character and word count, returning a cleanup function.
 */
export const configureCharacterCount = ({
  configPort,
  editorAPI,
  editorStore,
}: ConfigureCharacterCountParams) => {
  const countUpdateCleanup = handleCountUpdate({
    configPort,
    editorAPI,
    editorStore,
  });

  return () => {
    countUpdateCleanup();
  };
};
