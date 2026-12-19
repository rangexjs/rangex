import { getImageParts, imageAttrsShape } from "#components/Image";
import { componentsName } from "#constants";
import { createBlockComponentPlacement } from "#engine-links";

import {
  handleBlockResizeAppearance,
  handleCaptionPlaceholder,
  handleValidateDOMAttrs,
} from "../_Utilities";
import type { ConfigureImageParams } from "./ConfigureImage-types";
import { watchImageHandles } from "./WatchImageHandles";

/*
 * Wires up the image feature: attribute validation, resize, caption placeholders and a handle per image. Returns a
 * cleanup function that tears down all of it.
 */
export const configureImage = ({
  componentsStore,
  configPort,
  editorAPI,
}: ConfigureImageParams) => {
  const { attrValidators } = componentsStore.get(componentsName.image);

  handleValidateDOMAttrs({
    configPort,
    componentAttrsShape: imageAttrsShape,
    componentAttrValidators: attrValidators,
  });

  const blockComponentPlacement = createBlockComponentPlacement({
    editorAPI,
    componentsStore,
  });

  const resizeAppearanceCleanup = handleBlockResizeAppearance({
    blockResize: configPort.blockResize,
    editorAPI,
    componentName: componentsName.image,
    getAnchors: (blockComponent) => {
      const parts = getImageParts({ blockComponent });

      return parts;
    },
  });

  const captionPlaceholderCleanup = handleCaptionPlaceholder({
    editorAPI,
    componentName: componentsName.image,
    text: configPort.captionPlaceholder,
  });

  const handlesCleanup = watchImageHandles({
    configPort,
    editorAPI,
    componentsStore,
    blockComponentPlacement,
    attrValidators,
  });

  return () => {
    resizeAppearanceCleanup();
    captionPlaceholderCleanup();
    handlesCleanup();
  };
};
