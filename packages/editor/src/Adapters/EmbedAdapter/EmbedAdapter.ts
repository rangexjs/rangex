import type { EmbedAttrsShape } from "#components/Embed";
import { componentsName } from "#constants";
import { extendObjectProperties } from "#utilities";

import {
  createBlockResize,
  createElementRegistry,
  createValidateDOMAttrsPort,
  defaultCaptionPlaceholder,
} from "../_Utilities";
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
} from "./EmbedAdapter-types";

export const createEmbedAdapter = (
  ...params: CreateEmbedAdapterParams
): CreateEmbedAdapterResult => {
  const [
    { captionPlaceholder = defaultCaptionPlaceholder },
    { componentsStore, floatingContainer, scheduler },
  ] = params;

  const blockResizePort = createBlockResize<BlockResizeAnchorName>({
    floatingContainer,
    defaultOptions: defaultBlockResizeOptions,
  });

  const validateDOMAttrsPort = createValidateDOMAttrsPort<EmbedAttrsShape>();

  const quickActionsRegistry = createElementRegistry<
    QuickActionsElementContext,
    QuickActionsElementOptions
  >({
    container: floatingContainer,
  });

  const configPort: EmbedConfigPort = extendObjectProperties(validateDOMAttrsPort.configPort, {
    get blockResize() {
      return blockResizePort.configPort;
    },

    get captionPlaceholder() {
      return captionPlaceholder;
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

  const publicPort: EmbedPublicPort = extendObjectProperties(validateDOMAttrsPort.publicPort, {
    get blockResize() {
      return blockResizePort.publicPort;
    },

    get canSwap() {
      return componentsStore.has(componentsName.sourcePlaceholder);
    },

    registerQuickActionsElement(mount, options) {
      quickActionsRegistry.register(mount, options);
    },
  } satisfies EmbedPublicPortProps);

  return { configPort, publicPort };
};
