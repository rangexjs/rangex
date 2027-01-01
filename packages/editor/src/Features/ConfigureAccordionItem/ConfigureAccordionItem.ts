import {
  validateAccordionItemParams,
  validateAccordionItemPartialParams,
} from "#components/AccordionItem";
import { componentsName } from "#constants";
import { createBlockComponentPlacement, createComponentLookup } from "#engine-links";

import { handleComponentUnwrap } from "../_Utilities";
import type { ConfigureAccordionItemParams } from "./ConfigureAccordionItem-types";
import { handleAccordionItemPlacement } from "./HandleAccordionItemPlacement";
import { handleAccordionItemPlacementState } from "./HandleAccordionItemPlacementState";
import { handleAccordionItemSelectionState } from "./HandleAccordionItemSelectionState";
import { handleAccordionItemSummaryToggle } from "./HandleAccordionItemSummaryToggle";
import { watchAccordionItemHandles } from "./WatchAccordionItemHandles";

/*
 * Wires up the accordion item block component: the params' validation, toolbar button state, insert/wrap placement,
 * summary toggle handling and a handle per accordion item. Returns a cleanup function that tears down all of it.
 */
export const configureAccordionItem = ({
  componentsStore,
  configPort,
  editorAPI,
  editorStore,
}: ConfigureAccordionItemParams) => {
  const { attrValidators } = componentsStore.get(componentsName.accordionItem);

  configPort.registerValidate(({ attrs }) =>
    validateAccordionItemParams({ attrValidators, attrs }),
  );

  configPort.registerValidatePartial(({ attrs }) =>
    validateAccordionItemPartialParams({ attrValidators, attrs }),
  );

  const blockComponentPlacement = createBlockComponentPlacement({
    editorAPI,
    componentsStore,
  });

  const componentLookup = createComponentLookup({ editorAPI });

  const selectionStateCleanup = handleAccordionItemSelectionState({
    configPort,
    editorStore,
    componentLookup,
  });

  const placementStateCleanup = handleAccordionItemPlacementState({
    configPort,
    editorStore,
    blockComponentPlacement,
  });

  const unwrapCleanup = handleComponentUnwrap({
    port: configPort,
    editorAPI,
    getComponent: () => {
      const accordionItem = componentLookup.closestBySelection({
        components: [componentsName.accordionItem],
      });

      return accordionItem;
    },
  });

  const insertionCleanup = handleAccordionItemPlacement({
    configPort,
    editorAPI,
    blockComponentPlacement,
    attrValidators,
  });

  const summaryToggleCleanup = handleAccordionItemSummaryToggle({ editorAPI });

  const handlesCleanup = watchAccordionItemHandles({
    configPort,
    editorAPI,
    editorStore,
    attrValidators,
  });

  return () => {
    selectionStateCleanup();
    placementStateCleanup();
    unwrapCleanup();
    insertionCleanup();
    summaryToggleCleanup();
    handlesCleanup();
  };
};
