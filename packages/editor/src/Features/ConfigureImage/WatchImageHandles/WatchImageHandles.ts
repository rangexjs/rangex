import type { BlockComponent } from "@rangex/core";

import { getImageParts, imageAttrsShape } from "#components/Image";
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
import type { WatchImageHandlesParams, WatchImageHandlesResult } from "./WatchImageHandles-types";

/*
 * Gives every image in the RootEditable a handle while it's there: binds its attributes, alignment and caption to the
 * image, wires its swap and removal, and creates its quick actions element, shown while the image or the element is
 * hovered. All of them are removed when the image leaves. Returns a cleanup function.
 */
export const watchImageHandles = ({
  configPort,
  editorAPI,
  editorStore,
  componentsStore,
  blockComponentPlacement,
  attrValidators,
}: WatchImageHandlesParams): WatchImageHandlesResult => {
  const imageCleanups = new Map<BlockComponent, () => void>();

  const attachImage = (component: BlockComponent) => {
    const configHandle = configPort.createHandle(component);

    const domAttrsCleanup = handleDOMAttrs({
      configPort: configHandle,
      component,
      editorAPI,
      componentAttrsShape: imageAttrsShape,
      componentAttrValidators: attrValidators,
      resolveElements: (blockComponent) => {
        const { line, block, img } = getImageParts({ blockComponent });

        return { line, block, img };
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
      localName: "img",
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
        const parts = getImageParts({ blockComponent: component });

        return parts;
      },
    });

    const activeSourceCleanup = handleActiveSource({
      configPort: configHandle,
      component,
      editorAPI,
    });

    const touchFocusCleanup = handleTouchFocus({ component, editorAPI });

    imageCleanups.set(component, () => {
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

  const detachImage = (component: BlockComponent) => {
    const imageCleanup = imageCleanups.get(component);

    if (!imageCleanup) {
      throw new Error("Image isn't tracked.");
    }

    imageCleanup();
    imageCleanups.delete(component);
  };

  const watchCleanup = watchComponents({
    editorAPI,
    componentName: componentsName.image,
    onAttach: (component) => {
      attachImage(component);
    },
    onDetach: (component) => {
      detachImage(component);
    },
  });

  return () => {
    watchCleanup();
  };
};
