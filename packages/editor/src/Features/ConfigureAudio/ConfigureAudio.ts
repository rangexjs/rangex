import { audioAttrsShape, getAudioParts } from "#components/Audio";
import { componentsName } from "#constants";
import { createBlockComponentPlacement } from "#engine-links";

import {
  handleBlockResizeAppearance,
  handleCaptionPlaceholder,
  handleValidateDOMAttrs,
} from "../_Utilities";
import type { ConfigureAudioParams } from "./ConfigureAudio-types";
import { watchAudioHandles } from "./WatchAudioHandles";

/*
 * Wires up the audio feature: attribute validation, resize, caption placeholders and a handle per audio. Returns a
 * cleanup function that tears down all of it.
 */
export const configureAudio = ({
  componentsStore,
  configPort,
  editorAPI,
}: ConfigureAudioParams) => {
  const { attrValidators } = componentsStore.get(componentsName.audio);

  handleValidateDOMAttrs({
    configPort,
    componentAttrsShape: audioAttrsShape,
    componentAttrValidators: attrValidators,
  });

  const blockComponentPlacement = createBlockComponentPlacement({
    editorAPI,
    componentsStore,
  });

  const resizeAppearanceCleanup = handleBlockResizeAppearance({
    blockResize: configPort.blockResize,
    editorAPI,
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
