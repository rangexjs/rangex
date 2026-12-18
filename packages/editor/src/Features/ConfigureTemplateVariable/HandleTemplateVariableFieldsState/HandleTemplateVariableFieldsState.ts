import { getRootStorage } from "#root";

import type { HandleTemplateVariableFieldsStateParams } from "./HandleTemplateVariableFieldsState-types";

/*
 * Binds the template variable's fields to the values in root storage, recomputed whenever the fields are changed and on
 * every snapshot (undo/redo included). Returns a cleanup function.
 */
export const handleTemplateVariableFieldsState = ({
  configPort,
  editorAPI,
  editorStore,
  fieldsChangeEmitter,
}: HandleTemplateVariableFieldsStateParams) => {
  const fieldsCleanup = configPort.bindFields({
    compute: () => {
      const { rootEditable } = editorAPI;

      const rootStorage = getRootStorage({ rootEditable });

      const fields = { ...rootStorage.templateVariable };

      return fields;
    },
    sources: [editorStore.snapshotIndex, fieldsChangeEmitter],
  });

  return () => {
    fieldsCleanup();
  };
};
