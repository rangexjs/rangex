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
import type {
  CreateEmbedAdapterParams,
  CreateEmbedAdapterResult,
  EmbedConfigPort,
  EmbedConfigPortProps,
  EmbedPublicPort,
  EmbedPublicPortProps,
  QuickActionsElementContext,
} from "./EmbedAdapter-types";

export const createEmbedAdapter = (
  ...params: CreateEmbedAdapterParams
): CreateEmbedAdapterResult => {
  const [
    { captionPlaceholder = defaultCaptionPlaceholder },
    { componentsStore, floatingContainer, scheduler },
  ] = params;

  const blockResize = createBlockResize({ floatingContainer, xPos: 16 });

  const validateDOMAttrsPort = createValidateDOMAttrsPort<EmbedAttrsShape>();

  const quickActionsRegistry = createElementRegistry<QuickActionsElementContext>({
    container: floatingContainer,
  });

  const configPort: EmbedConfigPort = extendObjectProperties(validateDOMAttrsPort.configPort, {
    get blockResize() {
      return blockResize;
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
    get canSwap() {
      return componentsStore.has(componentsName.sourcePlaceholder);
    },

    registerQuickActionsElement(callback) {
      quickActionsRegistry.register(callback);
    },
  } satisfies EmbedPublicPortProps);

  return { configPort, publicPort };
};
