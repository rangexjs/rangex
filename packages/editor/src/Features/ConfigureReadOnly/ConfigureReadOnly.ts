import { createEmitter } from "#utilities";

import type { ConfigureReadOnlyParams, SetReadOnlyParams } from "./ConfigureReadOnly-types";

const readOnlyProperty = "--rx-read-only";

/*
 * Makes the editor read-only or editable, and tells the styles through the editor's host.
 */
const setReadOnly = ({ editorAPI, enabled }: SetReadOnlyParams) => {
  editorAPI.setIsTextAreaEditable(!enabled);

  editorAPI.host.style.setProperty(readOnlyProperty, `${enabled}`);
};

/*
 * Makes the editor read-only if it starts so, binds the enabled state to the editor's editability and applies its set.
 * Returns a cleanup function.
 */
export const configureReadOnly = ({ configPort, editorAPI }: ConfigureReadOnlyParams) => {
  if (configPort.initialEnabled) {
    setReadOnly({ editorAPI, enabled: true });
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
    setReadOnly({ editorAPI, enabled });

    editableChangeEmitter.emit();
  });

  return () => {
    unsubscribeSetEnabled();
    enabledCleanup();
  };
};
