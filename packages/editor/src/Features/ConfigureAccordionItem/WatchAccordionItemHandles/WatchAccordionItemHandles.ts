import type { BlockComponent } from "@rangex/core";

import { accordionItemAttrsShape, getAccordionItemParts } from "#components/AccordionItem";
import { componentsName } from "#constants";
import { watchComponents } from "#engine-links";

import {
  blockCornerQuickActionsAnchorStyle,
  handleDOMAttrs,
  handleLineRemove,
  handleQuickActionsAppearance,
} from "../../_Utilities";
import type {
  WatchAccordionItemHandlesParams,
  WatchAccordionItemHandlesResult,
} from "./WatchAccordionItemHandles-types";

/*
 * Gives every accordion item in the RootEditable a handle while it's there: binds its domAttrs to the item, wires its
 * removal and creates its quick actions element, shown while the item or the element is hovered. All of them are
 * removed when the item leaves. Returns a cleanup function.
 */
export const watchAccordionItemHandles = ({
  configPort,
  editorAPI,
  attrValidators,
}: WatchAccordionItemHandlesParams): WatchAccordionItemHandlesResult => {
  const accordionItemCleanups = new Map<BlockComponent, () => void>();

  const attachAccordionItem = (component: BlockComponent) => {
    const configHandle = configPort.createHandle(component);

    const domAttrsCleanup = handleDOMAttrs({
      configPort: configHandle,
      component,
      editorAPI,
      componentAttrsShape: accordionItemAttrsShape,
      componentAttrValidators: attrValidators,
      resolveElements: (accordionItem) => getAccordionItemParts({ blockComponent: accordionItem }),
    });

    const removeCleanup = handleLineRemove({
      port: configHandle,
      editorAPI,
      getCurrentLine: () => {
        const line = component.$$parentElement;

        return line;
      },
    });

    const quickActionsCleanup = handleQuickActionsAppearance({
      configPort: configHandle,
      component,
      editorAPI,
      getAnchors: () => {
        const parts = getAccordionItemParts({ blockComponent: component });

        return parts;
      },
      defaultAnchorStyle: blockCornerQuickActionsAnchorStyle,
    });

    accordionItemCleanups.set(component, () => {
      quickActionsCleanup();
      removeCleanup();
      domAttrsCleanup();
    });
  };

  const detachAccordionItem = (component: BlockComponent) => {
    const accordionItemCleanup = accordionItemCleanups.get(component);

    if (!accordionItemCleanup) {
      throw new Error("AccordionItem isn't tracked.");
    }

    accordionItemCleanup();
    accordionItemCleanups.delete(component);
  };

  const watchCleanup = watchComponents({
    editorAPI,
    componentName: componentsName.accordionItem,
    onAttach: (component) => {
      attachAccordionItem(component);
    },
    onDetach: (component) => {
      detachAccordionItem(component);
    },
  });

  return () => {
    watchCleanup();
  };
};
