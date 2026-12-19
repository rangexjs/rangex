import { getVideoParts, videoAttrsShape } from "#components/Video";
import { componentsName } from "#constants";
import { createBlockComponentPlacement } from "#engine-links";

import {
  handleBlockResizeAppearance,
  handleCaptionPlaceholder,
  handleValidateDOMAttrs,
} from "../_Utilities";
import type { ConfigureVideoParams } from "./ConfigureVideo-types";
import { watchVideoHandles } from "./WatchVideoHandles";

/*
 * Wires up the video feature: attribute validation, resize, caption placeholders and a handle per video. Returns a
 * cleanup function that tears down all of it.
 */
export const configureVideo = ({
  componentsStore,
  configPort,
  editorAPI,
}: ConfigureVideoParams) => {
  const { attrValidators } = componentsStore.get(componentsName.video);

  handleValidateDOMAttrs({
    configPort,
    componentAttrsShape: videoAttrsShape,
    componentAttrValidators: attrValidators,
  });

  const blockComponentPlacement = createBlockComponentPlacement({
    editorAPI,
    componentsStore,
  });

  const resizeAppearanceCleanup = handleBlockResizeAppearance({
    blockResize: configPort.blockResize,
    editorAPI,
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
