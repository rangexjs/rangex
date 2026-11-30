import type { ThemeValue } from "#context";
import { createStateEmitter } from "#utilities";

import type { AppStateEmitters, CreateStateEmittersParams } from "./CreateStateEmitters-types";

/*
 * Creates the RichTextEditor's state emitters. They are the source of truth for these states: the RichTextEditor
 * instance reads and sets them, the UI mirrors them.
 */
export const createStateEmitters = ({
  theme = "system",
}: CreateStateEmittersParams): AppStateEmitters => {
  const stateEmitters: AppStateEmitters = {
    theme: createStateEmitter<ThemeValue>(theme),
    isLocked: createStateEmitter<boolean>(false),
  };

  return stateEmitters;
};
