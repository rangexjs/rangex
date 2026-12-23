import { componentsName } from "#constants";
import { createProvider, extendObjectProperties } from "#utilities";

import { createBlockResize, createElementRegistry, defaultCaptionPlaceholder } from "../_Utilities";
import { createVideoHandle } from "./CreateVideoHandle";
import { defaultBlockResizeOptions } from "./VideoAdapter-default";
import type {
  BlockResizeAnchorName,
  CreateVideoAdapterParams,
  CreateVideoAdapterResult,
  QuickActionsElementContext,
  QuickActionsElementOptions,
  ValidatePartialProviderFn,
  ValidateProviderFn,
  VideoConfigPort,
  VideoConfigPortProps,
  VideoPublicPort,
  VideoPublicPortProps,
} from "./VideoAdapter-types";

export const createVideoAdapter = (
  ...params: CreateVideoAdapterParams
): CreateVideoAdapterResult => {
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

  const configPort: VideoConfigPort = extendObjectProperties({}, {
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
      const configHandle = createVideoHandle({
        component,
        scheduler,
        quickActionsRegistry,
      });

      return configHandle;
    },
  } satisfies VideoConfigPortProps);

  const publicPort: VideoPublicPort = extendObjectProperties({}, {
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
  } satisfies VideoPublicPortProps);

  return { configPort, publicPort };
};
