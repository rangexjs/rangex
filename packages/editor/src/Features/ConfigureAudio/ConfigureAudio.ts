import { getAudioParts, validateAudioParams, validateAudioPartialParams } from "#components/Audio";
import { componentsName } from "#constants";
import { createBlockComponentPlacement } from "#engine-links";

import { handleBlockResizeAppearance, handleCaptionPlaceholder } from "../_Utilities";
import type { ConfigureAudioParams } from "./ConfigureAudio-types";
import { watchAudioHandles } from "./WatchAudioHandles";

/*
 * Wires up the audio feature: the params' validation, resize, caption placeholders and a handle per audio. Returns a
 * cleanup function that tears down all of it.
 */
export const configureAudio = ({
  componentsStore,
  configPort,
  editorAPI,
  editorStore,
}: ConfigureAudioParams) => {
  const { attrValidators } = componentsStore.get(componentsName.audio);

  configPort.registerValidate(({ attrs, fileId }) =>
    validateAudioParams({ attrValidators, attrs, fileId }),
  );

  configPort.registerValidatePartial(({ attrs, fileId }) =>
    validateAudioPartialParams({ attrValidators, attrs, fileId }),
  );

  const blockComponentPlacement = createBlockComponentPlacement({
    editorAPI,
    componentsStore,
  });

  const resizeAppearanceCleanup = handleBlockResizeAppearance({
    blockResize: configPort.blockResize,
    editorAPI,
    editorStore,
    componentName: componentsName.audio,
    getAnchors: (blockComponent) => {
      const parts = getAudioParts({ blockComponent });

      return parts;
    },
  });

  const captionPlaceholderCleanup = handleCaptionPlaceholder({
    editorAPI,
    componentName: componentsName.audio,
    text: configPort.captionPlaceholder,
  });

  const handlesCleanup = watchAudioHandles({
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
