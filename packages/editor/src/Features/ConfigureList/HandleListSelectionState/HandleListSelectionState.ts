import { componentsName } from "#constants";

import { changeListLocalName, getComponentList } from "../_Utilities";
import type { HandleListSelectionStateParams } from "./HandleListSelectionState-types";

/*
 * Binds whether the selection is inside a list, and that list's type, to the current selection and the editor content,
 * and converts that list when its type is set. Returns a cleanup function.
 */
export const handleListSelectionState = ({
  configPort,
  editorAPI,
  editorStore,
  componentLookup,
}: HandleListSelectionStateParams) => {
  const getSelectionList = () => {
    const list = componentLookup.closestBySelection({
      components: [componentsName.list],
    });

    return list;
  };

  const selectionActiveCleanup = configPort.bindSelectionActive({
    compute: () => {
      const component = getSelectionList();
      const selectionActive = component !== null;

      return selectionActive;
    },
    sources: [editorStore.selection, editorStore.structureChange],
  });

  const localNameCleanup = configPort.bindLocalName({
    compute: () => {
      const component = getSelectionList();

      if (!component) {
        return null;
      }

      const list = getComponentList({ component });

      return list.$$localName;
    },
    sources: [editorStore.selection, editorStore.structureChange],
  });

  const unsubscribeSetLocalName = configPort.onSetLocalName((localName) => {
    const component = getSelectionList();

    if (!component) {
      console.warn("handleListSelectionState: no list is currently active.");
      return;
    }

    changeListLocalName({ component, localName, editorAPI });
  });

  return () => {
    selectionActiveCleanup();
    localNameCleanup();
    unsubscribeSetLocalName();
  };
};
