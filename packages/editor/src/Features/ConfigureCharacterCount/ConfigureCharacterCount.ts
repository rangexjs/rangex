import type { ConfigureCharacterCountParams } from "./ConfigureCharacterCount-types";
import { handleCountUpdate } from "./HandleCountUpdate";

/*
 * Wires up the character and word count, returning a cleanup function.
 */
export const configureCharacterCount = ({
  configPort,
  editorAPI,
}: ConfigureCharacterCountParams) => {
  const countUpdateCleanup = handleCountUpdate({
    configPort,
    editorAPI,
  });

  return () => {
    countUpdateCleanup();
  };
};
