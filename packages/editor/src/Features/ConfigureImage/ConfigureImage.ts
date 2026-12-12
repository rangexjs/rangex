import { getImageParts, imageAttrsShape } from "#components/Image";
import { componentsName } from "#constants";
import { createBlockComponentPlacement } from "#engine-links";

import {
  handleBlockAlignState,
  handleBlockResizeAppearance,
  handleCaptionPlaceholder,
  handleCaptionState,
  handleDOMAttrs,
  handleQuickActionsAppearance,
  handleSelectionComponent,
  handleSwapToSourcePlaceholder,
} from "../_Utilities";
import type { ConfigureImageParams } from "./ConfigureImage-types";
import { handleImageInsertion } from "./HandleImageInsertion";

/*
 * Wires up the image feature: insertion, quick-actions overlay, resize, alignment, caption, attributes and
 * source-placeholder swap behavior. Returns a cleanup function that tears down all of it.
 */
export const configureImage = ({ adapterBus, configPort, editorAPI }: ConfigureImageParams) => {
  const blockComponentPlacement = createBlockComponentPlacement({
    editorAPI,
    adapterBus,
  });

  const selectionComponentCleanup = handleSelectionComponent({
    port: configPort,
    editorAPI,
    componentName: componentsName.image,
  });

  const insertionCleanup = handleImageInsertion({
    configPort,
    editorAPI,
    blockComponentPlacement,
  });

  const quickActionsCleanup = handleQuickActionsAppearance({
    port: configPort,
    quickActionsPort: configPort.quickActions,
    editorAPI,
    componentName: componentsName.image,
  });

  const resizeAppearanceCleanup = handleBlockResizeAppearance({
    blockResize: configPort.blockResize,
    editorAPI,
    componentName: componentsName.image,
  });

  const alignStateCleanup = handleBlockAlignState({
    port: configPort,
    editorAPI,
  });

  const captionPlaceholderCleanup = handleCaptionPlaceholder({
    editorAPI,
    componentName: componentsName.image,
    text: configPort.captionPlaceholder,
  });

  const captionStateCleanup = handleCaptionState({
    port: configPort,
    editorAPI,
    localName: "img",
  });

  const domAttrsCleanup = handleDOMAttrs({
    currentComponentPort: configPort,
    domAttrsPort: configPort,
    editorAPI,
    componentAttrsShape: imageAttrsShape,
    componentAttrValidators: configPort.attrValidators,
    resolveElements: (blockComponent) => {
      const { line, block, img } = getImageParts({ blockComponent });

      return { line, block, img };
    },
  });

  const swapCleanup = handleSwapToSourcePlaceholder({
    port: configPort,
    editorAPI,
  });

  return () => {
    selectionComponentCleanup();
    insertionCleanup();
    quickActionsCleanup();
    resizeAppearanceCleanup();
    alignStateCleanup();
    captionPlaceholderCleanup();
    captionStateCleanup();
    domAttrsCleanup();
    swapCleanup();
  };
};
