import type { BlockComponent } from "@rangex/core";

import { getBlockQuoteParts } from "#components/BlockQuote";
import { componentsName } from "#constants";
import { watchComponents } from "#engine-links";

import {
  blockCornerQuickActionsAnchorStyle,
  handleLineRemove,
  handleQuickActionsAppearance,
} from "../../_Utilities";
import type {
  WatchBlockQuoteHandlesParams,
  WatchBlockQuoteHandlesResult,
} from "./WatchBlockQuoteHandles-types";

/*
 * Gives every block quote in the RootEditable a handle while it's there: wires its removal and creates its quick actions
 * element, shown while the block quote or the element is hovered. All of them are removed when the block quote leaves.
 * Returns a cleanup function.
 */
export const watchBlockQuoteHandles = ({
  configPort,
  editorAPI,
}: WatchBlockQuoteHandlesParams): WatchBlockQuoteHandlesResult => {
  const blockQuoteCleanups = new Map<BlockComponent, () => void>();

  const attachBlockQuote = (component: BlockComponent) => {
    const configHandle = configPort.createHandle(component);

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
        const parts = getBlockQuoteParts({ blockComponent: component });

        return parts;
      },
      defaultAnchorStyle: blockCornerQuickActionsAnchorStyle,
    });

    blockQuoteCleanups.set(component, () => {
      quickActionsCleanup();
      removeCleanup();
    });
  };

  const detachBlockQuote = (component: BlockComponent) => {
    const blockQuoteCleanup = blockQuoteCleanups.get(component);

    if (!blockQuoteCleanup) {
      throw new Error("BlockQuote isn't tracked.");
    }

    blockQuoteCleanup();
    blockQuoteCleanups.delete(component);
  };

  const watchCleanup = watchComponents({
    editorAPI,
    componentName: componentsName.blockQuote,
    onAttach: (component) => {
      attachBlockQuote(component);
    },
    onDetach: (component) => {
      detachBlockQuote(component);
    },
  });

  return () => {
    watchCleanup();
  };
};
