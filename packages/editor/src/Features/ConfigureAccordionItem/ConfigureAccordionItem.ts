import { accordionItemAttrsShape, getAccordionItemParts } from "#components/AccordionItem";
import { componentsName } from "#constants";
import { createBlockComponentPlacement } from "#engine-links";

import { handleComponentUnwrap, handleDOMAttrs, handleSelectionComponent } from "../_Utilities";
import type { ConfigureAccordionItemParams } from "./ConfigureAccordionItem-types";
import { handleAccordionItemPlacement } from "./HandleAccordionItemPlacement";
import { handleAccordionItemPlacementState } from "./HandleAccordionItemPlacementState";
import { handleAccordionItemSummaryToggle } from "./HandleAccordionItemSummaryToggle";

/*
 * Wires up the accordion item block component: toolbar button state, insert/wrap placement,
 * and summary toggle handling. Returns a cleanup function that tears down all of it.
 */
export const configureAccordionItem = ({
  componentsStore,
  configPort,
  editorAPI,
}: ConfigureAccordionItemParams) => {
  const blockComponentPlacement = createBlockComponentPlacement({
    editorAPI,
    componentsStore,
  });

  const selectionComponentCleanup = handleSelectionComponent({
    port: configPort,
    editorAPI,
    componentName: componentsName.accordionItem,
  });

  const placementStateCleanup = handleAccordionItemPlacementState({
    configPort,
    editorAPI,
    blockComponentPlacement,
  });

  const unwrapCleanup = handleComponentUnwrap({
    port: configPort,
    editorAPI,
    getComponent: () => configPort.currentComponent,
  });

  const insertionCleanup = handleAccordionItemPlacement({
    configPort,
    editorAPI,
    blockComponentPlacement,
  });

  const domAttrsCleanup = handleDOMAttrs({
    currentComponentPort: configPort,
    domAttrsPort: configPort,
    editorAPI,
    componentAttrsShape: accordionItemAttrsShape,
    componentAttrValidators: configPort.attrValidators,
    resolveElements: (accordionItem) => getAccordionItemParts({ blockComponent: accordionItem }),
  });

  const summaryToggleCleanup = handleAccordionItemSummaryToggle({ editorAPI });

  return () => {
    selectionComponentCleanup();
    placementStateCleanup();
    unwrapCleanup();
    insertionCleanup();
    domAttrsCleanup();
    summaryToggleCleanup();
  };
};
