import type { VideoAttrsShape } from "#components/Video";
import { componentsName } from "#constants";
import { extendObjectProperties } from "#utilities";

import {
  createBlockResize,
  createElementRegistry,
  createValidateDOMAttrsPort,
  defaultCaptionPlaceholder,
} from "../_Utilities";
import { createVideoHandle } from "./CreateVideoHandle";
import type {
  CreateVideoAdapterParams,
  CreateVideoAdapterResult,
  QuickActionsElementContext,
  QuickActionsElementOptions,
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

  const blockResize = createBlockResize({ floatingContainer, xPos: 16 });

  const validateDOMAttrsPort = createValidateDOMAttrsPort<VideoAttrsShape>();

  const quickActionsRegistry = createElementRegistry<
    QuickActionsElementContext,
    QuickActionsElementOptions
  >({
    container: floatingContainer,
  });

  const configPort: VideoConfigPort = extendObjectProperties(validateDOMAttrsPort.configPort, {
    get blockResize() {
      return blockResize;
    },

    get captionPlaceholder() {
      return captionPlaceholder;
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

  const publicPort: VideoPublicPort = extendObjectProperties(validateDOMAttrsPort.publicPort, {
    get canSwap() {
      return componentsStore.has(componentsName.sourcePlaceholder);
    },

    registerQuickActionsElement(mount, options) {
      quickActionsRegistry.register(mount, options);
    },
  } satisfies VideoPublicPortProps);

  return { configPort, publicPort };
};
