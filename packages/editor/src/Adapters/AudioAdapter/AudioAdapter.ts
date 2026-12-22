import { componentsName } from "#constants";
import { createProvider, extendObjectProperties } from "#utilities";

import { createBlockResize, createElementRegistry, defaultCaptionPlaceholder } from "../_Utilities";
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
  ValidatePartialProviderFn,
  ValidateProviderFn,
} from "./AudioAdapter-types";
import { createAudioHandle } from "./CreateAudioHandle";

export const createAudioAdapter = (
  ...params: CreateAudioAdapterParams
): CreateAudioAdapterResult => {
  const [
    { captionPlaceholder = defaultCaptionPlaceholder },
    { componentsStore, floatingContainer, scheduler },
  ] = params;

  // Providers
  const validateProvider = createProvider<ValidateProviderFn>("Validate");
  const validatePartialProvider = createProvider<ValidatePartialProviderFn>("ValidatePartial");

  const blockResizePort = createBlockResize<BlockResizeAnchorName>({
    floatingContainer,
    defaultOptions: defaultBlockResizeOptions,
  });

  const quickActionsRegistry = createElementRegistry<
    QuickActionsElementContext,
    QuickActionsElementOptions
  >({
    container: floatingContainer,
  });

  const configPort: AudioConfigPort = extendObjectProperties({}, {
    get blockResize() {
      return blockResizePort.configPort;
    },

    get captionPlaceholder() {
      return captionPlaceholder;
    },

    registerValidate(provider) {
      validateProvider.register(provider);
    },

    registerValidatePartial(provider) {
      validatePartialProvider.register(provider);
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

  const publicPort: AudioPublicPort = extendObjectProperties({}, {
    get blockResize() {
      return blockResizePort.publicPort;
    },

    get canSwap() {
      return componentsStore.has(componentsName.sourcePlaceholder);
    },

    validate(params) {
      const result = validateProvider.call(params);

      return result;
    },

    validatePartial(params) {
      const result = validatePartialProvider.call(params);

      return result;
    },

    registerQuickActionsElement(mount, options) {
      quickActionsRegistry.register(mount, options);
    },
  } satisfies AudioPublicPortProps);

  return { configPort, publicPort };
};
