import { createEmitter } from "#utilities";

import type { ConfigureReadOnlyParams } from "./ConfigureReadOnly-types";

/*
 * Makes the editor read-only if it starts so, binds the enabled state to the editor's editability and applies its set.
 * Returns a cleanup function.
 */
export const configureReadOnly = ({ configPort, editorAPI }: ConfigureReadOnlyParams) => {
  if (configPort.initialEnabled) {
    editorAPI.setIsTextAreaEditable(false);
  }

  const editableChangeEmitter = createEmitter<() => void>();

  const enabledCleanup = configPort.bindEnabled({
    compute: () => {
      const enabled = !editorAPI.getIsTextAreaEditable();

      return enabled;
    },
    sources: [editableChangeEmitter],
  });

  const unsubscribeSetEnabled = configPort.onSetEnabled((enabled) => {
    editorAPI.setIsTextAreaEditable(!enabled);

    editableChangeEmitter.emit();
  });

  return () => {
    unsubscribeSetEnabled();
    enabledCleanup();
  };
};
