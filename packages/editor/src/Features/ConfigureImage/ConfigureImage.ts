import { getImageParts, validateImageParams, validateImagePartialParams } from "#components/Image";
import { componentsName } from "#constants";
import { createBlockComponentPlacement } from "#engine-links";

import { handleBlockResizeAppearance, handleCaptionPlaceholder } from "../_Utilities";
import type { ConfigureImageParams } from "./ConfigureImage-types";
import { watchImageHandles } from "./WatchImageHandles";

/*
 * Wires up the image feature: the params' validation, resize, caption placeholders and a handle per image. Returns a
 * cleanup function that tears down all of it.
 */
export const configureImage = ({
  componentsStore,
  configPort,
  editorAPI,
  editorStore,
}: ConfigureImageParams) => {
  const { attrValidators } = componentsStore.get(componentsName.image);

  configPort.registerValidate(({ attrs, fileId }) =>
    validateImageParams({ attrValidators, attrs, fileId }),
  );

  configPort.registerValidatePartial(({ attrs, fileId }) =>
    validateImagePartialParams({ attrValidators, attrs, fileId }),
  );

  const blockComponentPlacement = createBlockComponentPlacement({
    editorAPI,
    componentsStore,
  });

  const resizeAppearanceCleanup = handleBlockResizeAppearance({
    blockResize: configPort.blockResize,
    editorAPI,
    editorStore,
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
    editorStore,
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
