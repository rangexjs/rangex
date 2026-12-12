import type { BlockComponent } from "@rangex/core";

import type { AudioAttrsShape } from "#components/Audio";
import { componentsName } from "#constants";
import { extendObjectProperties } from "#utilities";

import {
  createBlockAlignPort,
  createBlockResize,
  createCaptionPort,
  createCurrentComponentPort,
  createDOMAttrsPort,
  createQuickActionsPort,
  createSwapToSourcePlaceholderPort,
  defaultCaptionPlaceholder,
} from "../_Utilities";
import type {
  AudioConfigPort,
  AudioConfigPortProps,
  AudioPublicPort,
  AudioPublicPortProps,
  CreateAudioAdapterParams,
  CreateAudioAdapterResult,
} from "./AudioAdapter-types";

export const createAudioAdapter = (
  ...params: CreateAudioAdapterParams
): CreateAudioAdapterResult => {
  const [
    { captionPlaceholder = defaultCaptionPlaceholder },
    { adapterBus, componentsStore, floatingContainer },
  ] = params;

  adapterBus.registerAdapter("audio");

  const { attrValidators: audioAttrValidators } = componentsStore.get(componentsName.audio);

  const blockResize = createBlockResize({ floatingContainer, xPos: 0 });

  const captionPort = createCaptionPort();
  const blockAlignPort = createBlockAlignPort();
  const currentComponentPort = createCurrentComponentPort<BlockComponent>();
  const domAttrsPort = createDOMAttrsPort<AudioAttrsShape>();
  const swapToSourcePlaceholderPort = createSwapToSourcePlaceholderPort({
    adapterBus,
  });
  const quickActionsPort = createQuickActionsPort({ floatingContainer });

  const configPort: AudioConfigPort = extendObjectProperties(
    captionPort.configPort,
    blockAlignPort.configPort,
    currentComponentPort.configPort,
    domAttrsPort.configPort,
    swapToSourcePlaceholderPort.configPort,
    {
      get blockResize() {
        return blockResize;
      },

      get captionPlaceholder() {
        return captionPlaceholder;
      },

      get attrValidators() {
        return audioAttrValidators;
      },

      get quickActions() {
        return quickActionsPort.configPort;
      },

      onSourceResolve(callback) {
        const cleanup = adapterBus.onSourceResolve(callback);
        return () => cleanup();
      },
    } satisfies AudioConfigPortProps,
  );

  const publicPort: AudioPublicPort = extendObjectProperties(
    captionPort.publicPort,
    blockAlignPort.publicPort,
    currentComponentPort.publicPort,
    domAttrsPort.publicPort,
    swapToSourcePlaceholderPort.publicPort,
    {
      get quickActions() {
        return quickActionsPort.publicPort;
      },
    } satisfies AudioPublicPortProps,
  );

  return { configPort, publicPort };
};
