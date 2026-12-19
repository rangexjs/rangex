import type { AudioAttrsShape } from "#components/Audio";
import { componentsName } from "#constants";
import { extendObjectProperties } from "#utilities";

import {
  createBlockResize,
  createElementRegistry,
  createValidateDOMAttrsPort,
  defaultCaptionPlaceholder,
} from "../_Utilities";
import { defaultBlockResizeOptions } from "./AudioAdapter-default";
import type {
  AudioConfigPort,
  AudioConfigPortProps,
  AudioPublicPort,
  AudioPublicPortProps,
  BlockResizeAnchorName,
  CreateAudioAdapterParams,
  CreateAudioAdapterResult,
  QuickActionsElementContext,
  QuickActionsElementOptions,
} from "./AudioAdapter-types";
import { createAudioHandle } from "./CreateAudioHandle";

export const createAudioAdapter = (
  ...params: CreateAudioAdapterParams
): CreateAudioAdapterResult => {
  const [
    { captionPlaceholder = defaultCaptionPlaceholder },
    { componentsStore, floatingContainer, scheduler },
  ] = params;

  const blockResizePort = createBlockResize<BlockResizeAnchorName>({
    floatingContainer,
    defaultOptions: defaultBlockResizeOptions,
  });

  const validateDOMAttrsPort = createValidateDOMAttrsPort<AudioAttrsShape>();

  const quickActionsRegistry = createElementRegistry<
    QuickActionsElementContext,
    QuickActionsElementOptions
  >({
    container: floatingContainer,
  });

  const configPort: AudioConfigPort = extendObjectProperties(validateDOMAttrsPort.configPort, {
    get blockResize() {
      return blockResizePort.configPort;
    },

    get captionPlaceholder() {
      return captionPlaceholder;
    },

    createHandle(component) {
      const configHandle = createAudioHandle({
        component,
        scheduler,
        quickActionsRegistry,
      });

      return configHandle;
    },
  } satisfies AudioConfigPortProps);

  const publicPort: AudioPublicPort = extendObjectProperties(validateDOMAttrsPort.publicPort, {
    get blockResize() {
      return blockResizePort.publicPort;
    },

    get canSwap() {
      return componentsStore.has(componentsName.sourcePlaceholder);
    },

    registerQuickActionsElement(mount, options) {
      quickActionsRegistry.register(mount, options);
    },
  } satisfies AudioPublicPortProps);

  return { configPort, publicPort };
};
