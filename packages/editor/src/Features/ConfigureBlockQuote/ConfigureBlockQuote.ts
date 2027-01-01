import { componentsName } from "#constants";
import { createBlockComponentPlacement, createComponentLookup } from "#engine-links";

import { handleComponentUnwrap } from "../_Utilities";
import type { ConfigureBlockQuoteParams } from "./ConfigureBlockQuote-types";
import { handleBlockQuotePlacement } from "./HandleBlockQuotePlacement";
import { handleBlockQuotePlacementState } from "./HandleBlockQuotePlacementState";
import { handleBlockQuoteSelectionState } from "./HandleBlockQuoteSelectionState";
import { watchBlockQuoteHandles } from "./WatchBlockQuoteHandles";

/*
 * Wires up the block quote: toolbar button state, insert/wrap placement, unwrap and a handle per block quote. Returns a
 * cleanup function.
 */
export const configureBlockQuote = ({
  componentsStore,
  configPort,
  editorAPI,
  editorStore,
}: ConfigureBlockQuoteParams) => {
  const blockComponentPlacement = createBlockComponentPlacement({
    editorAPI,
    componentsStore,
  });

  const componentLookup = createComponentLookup({ editorAPI });

  const selectionStateCleanup = handleBlockQuoteSelectionState({
    configPort,
    editorStore,
    componentLookup,
  });

  const placementStateCleanup = handleBlockQuotePlacementState({
    configPort,
    editorStore,
    blockComponentPlacement,
  });

  const unwrapCleanup = handleComponentUnwrap({
    port: configPort,
    editorAPI,
    getComponent: () => {
      const blockQuote = componentLookup.closestBySelection({
        components: [componentsName.blockQuote],
      });

      return blockQuote;
    },
  });

  const placementCleanup = handleBlockQuotePlacement({
    configPort,
    editorAPI,
    blockComponentPlacement,
  });

  const handlesCleanup = watchBlockQuoteHandles({ configPort, editorAPI, editorStore });

  return () => {
    selectionStateCleanup();
    placementStateCleanup();
    unwrapCleanup();
    placementCleanup();
    handlesCleanup();
  };
};
