import { embedAttrsShape, getEmbedParts } from "#components/Embed";
import { componentsName } from "#constants";
import { createBlockComponentPlacement } from "#engine-links";

import {
  handleBlockResizeAppearance,
  handleCaptionPlaceholder,
  handleValidateDOMAttrs,
} from "../_Utilities";
import type { ConfigureEmbedParams } from "./ConfigureEmbed-types";
import { watchEmbedHandles } from "./WatchEmbedHandles";

/*
 * Wires up the embed feature: attribute validation, resize, caption placeholders and a handle per embed. Returns a
 * cleanup function that tears down all of it.
 */
export const configureEmbed = ({
  componentsStore,
  configPort,
  editorAPI,
}: ConfigureEmbedParams) => {
  const { attrValidators } = componentsStore.get(componentsName.embed);

  handleValidateDOMAttrs({
    configPort,
    componentAttrsShape: embedAttrsShape,
    componentAttrValidators: attrValidators,
  });

  const blockComponentPlacement = createBlockComponentPlacement({
    editorAPI,
    componentsStore,
  });

  const resizeAppearanceCleanup = handleBlockResizeAppearance({
    blockResize: configPort.blockResize,
    editorAPI,
    componentName: componentsName.embed,
    getAnchors: (blockComponent) => {
      const parts = getEmbedParts({ blockComponent });

      return parts;
    },
  });

  const captionPlaceholderCleanup = handleCaptionPlaceholder({
    editorAPI,
    componentName: componentsName.embed,
    text: configPort.captionPlaceholder,
  });

  const handlesCleanup = watchEmbedHandles({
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
