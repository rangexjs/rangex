import { componentsName } from "#constants";

import type { HandleAccordionItemSelectionStateParams } from "./HandleAccordionItemSelectionState-types";

/*
 * Binds whether the selection is inside an accordion item to the current selection and the editor content. Returns a
 * cleanup function.
 */
export const handleAccordionItemSelectionState = ({
  configPort,
  editorStore,
  componentLookup,
}: HandleAccordionItemSelectionStateParams) => {
  const isSelectionActiveCleanup = configPort.bindIsSelectionActive({
    compute: () => {
      const accordionItem = componentLookup.closestBySelection({
        components: [componentsName.accordionItem],
      });

      return accordionItem !== null;
    },
    sources: [editorStore.selection, editorStore.structureChange],
  });

  return () => {
    isSelectionActiveCleanup();
  };
};
