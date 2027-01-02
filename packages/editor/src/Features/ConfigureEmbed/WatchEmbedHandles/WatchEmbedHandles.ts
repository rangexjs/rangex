import type { BlockComponent } from "@rangex/core";

import { embedAttrsShape, getEmbedParts } from "#components/Embed";
import { componentsName } from "#constants";
import { watchComponents } from "#engine-links";

import {
  handleActiveSource,
  handleBlockAlignState,
  handleCaptionState,
  handleDOMAttrs,
  handleLineRemove,
  handleQuickActionsAppearance,
  handleSwapToSourcePlaceholder,
  handleTouchFocus,
} from "../../_Utilities";
import type { WatchEmbedHandlesParams, WatchEmbedHandlesResult } from "./WatchEmbedHandles-types";

/*
 * Gives every embed in the RootEditable a handle while it's there: binds its attributes, alignment and caption to the
 * embed, wires its swap and removal, and creates its quick actions element, shown while the embed or the element is
 * hovered. All of them are removed when the embed leaves. Returns a cleanup function.
 */
export const watchEmbedHandles = ({
  configPort,
  editorAPI,
  editorStore,
  componentsStore,
  blockComponentPlacement,
  attrValidators,
}: WatchEmbedHandlesParams): WatchEmbedHandlesResult => {
  const embedCleanups = new Map<BlockComponent, () => void>();

  const attachEmbed = (component: BlockComponent) => {
    const configHandle = configPort.createHandle(component);

    const domAttrsCleanup = handleDOMAttrs({
      configPort: configHandle,
      component,
      editorAPI,
      componentAttrsShape: embedAttrsShape,
      componentAttrValidators: attrValidators,
      resolveElements: (blockComponent) => {
        const { line, block, iframe } = getEmbedParts({ blockComponent });

        return { line, block, iframe };
      },
    });

    const alignCleanup = handleBlockAlignState({
      configPort: configHandle,
      component,
      editorAPI,
    });

    const captionCleanup = handleCaptionState({
      configPort: configHandle,
      component,
      editorAPI,
      localName: "iframe",
    });

    const swapCleanup = handleSwapToSourcePlaceholder({
      configPort: configHandle,
      component,
      editorAPI,
      componentsStore,
      blockComponentPlacement,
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
      editorStore,
      getAnchors: () => {
        const parts = getEmbedParts({ blockComponent: component });

        return parts;
      },
    });

    const activeSourceCleanup = handleActiveSource({
      configPort: configHandle,
      component,
      editorAPI,
    });

    const touchFocusCleanup = handleTouchFocus({ component, editorAPI });

    embedCleanups.set(component, () => {
      touchFocusCleanup();
      activeSourceCleanup();
      quickActionsCleanup();
      removeCleanup();
      swapCleanup();
      captionCleanup();
      alignCleanup();
      domAttrsCleanup();
    });
  };

  const detachEmbed = (component: BlockComponent) => {
    const embedCleanup = embedCleanups.get(component);

    if (!embedCleanup) {
      throw new Error("Embed isn't tracked.");
    }

    embedCleanup();
    embedCleanups.delete(component);
  };

  const watchCleanup = watchComponents({
    editorAPI,
    componentName: componentsName.embed,
    onAttach: (component) => {
      attachEmbed(component);
    },
    onDetach: (component) => {
      detachEmbed(component);
    },
  });

  return () => {
    watchCleanup();
  };
};
