import { getEmbedParts, validateEmbedParams, validateEmbedPartialParams } from "#components/Embed";
import { componentsName } from "#constants";
import { createBlockComponentPlacement } from "#engine-links";

import { handleBlockResizeAppearance, handleCaptionPlaceholder } from "../_Utilities";
import type { ConfigureEmbedParams } from "./ConfigureEmbed-types";
import { watchEmbedHandles } from "./WatchEmbedHandles";

/*
 * Wires up the embed feature: the params' validation, resize, caption placeholders and a handle per embed. Returns a
 * cleanup function that tears down all of it.
 */
export const configureEmbed = ({
  componentsStore,
  configPort,
  editorAPI,
  editorStore,
}: ConfigureEmbedParams) => {
  const { attrValidators } = componentsStore.get(componentsName.embed);

  configPort.registerValidate(({ attrs }) => validateEmbedParams({ attrValidators, attrs }));

  configPort.registerValidatePartial(({ attrs }) =>
    validateEmbedPartialParams({ attrValidators, attrs }),
  );

  const blockComponentPlacement = createBlockComponentPlacement({
    editorAPI,
    componentsStore,
  });

  const resizeAppearanceCleanup = handleBlockResizeAppearance({
    blockResize: configPort.blockResize,
    editorAPI,
    editorStore,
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
