import { componentsName } from "#constants";
import { createProvider, extendObjectProperties } from "#utilities";

import { createBlockResize, createElementRegistry, defaultCaptionPlaceholder } from "../_Utilities";
import { createEmbedHandle } from "./CreateEmbedHandle";
import { defaultBlockResizeOptions } from "./EmbedAdapter-default";
import type {
  BlockResizeAnchorName,
  CreateEmbedAdapterParams,
  CreateEmbedAdapterResult,
  EmbedConfigPort,
  EmbedConfigPortProps,
  EmbedPublicPort,
  EmbedPublicPortProps,
  QuickActionsElementContext,
  QuickActionsElementOptions,
  ValidatePartialProviderFn,
  ValidateProviderFn,
} from "./EmbedAdapter-types";

export const createEmbedAdapter = (
  ...params: CreateEmbedAdapterParams
): CreateEmbedAdapterResult => {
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

  const configPort: EmbedConfigPort = extendObjectProperties({}, {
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
      const configHandle = createEmbedHandle({
        component,
        scheduler,
        quickActionsRegistry,
      });

      return configHandle;
    },
  } satisfies EmbedConfigPortProps);

  const publicPort: EmbedPublicPort = extendObjectProperties({}, {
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
  } satisfies EmbedPublicPortProps);

  return { configPort, publicPort };
};
