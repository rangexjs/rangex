import { componentsName } from "#constants";
import { createProvider, extendObjectProperties } from "#utilities";

import { createBlockResize, createElementRegistry, defaultCaptionPlaceholder } from "../_Utilities";
import { createImageHandle } from "./CreateImageHandle";
import { defaultBlockResizeOptions } from "./ImageAdapter-default";
import type {
  BlockResizeAnchorName,
  CreateImageAdapterParams,
  CreateImageAdapterResult,
  ImageConfigPort,
  ImageConfigPortProps,
  ImagePublicPort,
  ImagePublicPortProps,
  QuickActionsElementContext,
  QuickActionsElementOptions,
  ValidatePartialProviderFn,
  ValidateProviderFn,
} from "./ImageAdapter-types";

export const createImageAdapter = (
  ...params: CreateImageAdapterParams
): CreateImageAdapterResult => {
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

  const configPort: ImageConfigPort = extendObjectProperties({}, {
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
      const configHandle = createImageHandle({
        component,
        scheduler,
        quickActionsRegistry,
      });

      return configHandle;
    },
  } satisfies ImageConfigPortProps);

  const publicPort: ImagePublicPort = extendObjectProperties({}, {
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
  } satisfies ImagePublicPortProps);

  return { configPort, publicPort };
};
