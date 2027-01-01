import { getVideoParts, validateVideoParams, validateVideoPartialParams } from "#components/Video";
import { componentsName } from "#constants";
import { createBlockComponentPlacement } from "#engine-links";

import { handleBlockResizeAppearance, handleCaptionPlaceholder } from "../_Utilities";
import type { ConfigureVideoParams } from "./ConfigureVideo-types";
import { watchVideoHandles } from "./WatchVideoHandles";

/*
 * Wires up the video feature: the params' validation, resize, caption placeholders and a handle per video. Returns a
 * cleanup function that tears down all of it.
 */
export const configureVideo = ({
  componentsStore,
  configPort,
  editorAPI,
  editorStore,
}: ConfigureVideoParams) => {
  const { attrValidators } = componentsStore.get(componentsName.video);

  configPort.registerValidate(({ attrs, fileId }) =>
    validateVideoParams({ attrValidators, attrs, fileId }),
  );

  configPort.registerValidatePartial(({ attrs, fileId }) =>
    validateVideoPartialParams({ attrValidators, attrs, fileId }),
  );

  const blockComponentPlacement = createBlockComponentPlacement({
    editorAPI,
    componentsStore,
  });

  const resizeAppearanceCleanup = handleBlockResizeAppearance({
    blockResize: configPort.blockResize,
    editorAPI,
    editorStore,
    componentName: componentsName.video,
    getAnchors: (blockComponent) => {
      const parts = getVideoParts({ blockComponent });

      return parts;
    },
  });

  const captionPlaceholderCleanup = handleCaptionPlaceholder({
    editorAPI,
    componentName: componentsName.video,
    text: configPort.captionPlaceholder,
  });

  const handlesCleanup = watchVideoHandles({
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
