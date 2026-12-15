import { componentsName } from "#constants";

import type { HandleAccordionItemPlacementStateParams } from "./HandleAccordionItemPlacementState-types";

/*
 * Binds the accordion item's insert/wrap availability to the current selection and the editor content. Returns a
 * cleanup function.
 */
export const handleAccordionItemPlacementState = ({
  configPort,
  editorStore,
  blockComponentPlacement,
}: HandleAccordionItemPlacementStateParams) => {
  const canInsertCleanup = configPort.bindCanInsert({
    compute: () => {
      const canInsert = blockComponentPlacement.canInsertBySelection({
        scope: "nearest-multi-line",
        allowedComponents: [componentsName.accordionItem],
      });

      return canInsert;
    },
    sources: [editorStore.selection, editorStore.structureChange],
  });

  const canWrapCleanup = configPort.bindCanWrap({
    compute: () => {
      const canWrap = blockComponentPlacement.canWrapBySelection({
        scope: "nearest-multi-line",
        allowedComponents: [componentsName.accordionItem],
      });

      return canWrap;
    },
    sources: [editorStore.selection, editorStore.structureChange],
  });

  return () => {
    canInsertCleanup();
    canWrapCleanup();
  };
};
