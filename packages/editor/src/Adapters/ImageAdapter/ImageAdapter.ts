import type { ImageAttrsShape } from "#components/Image";
import { componentsName } from "#constants";
import { extendObjectProperties } from "#utilities";

import {
  createBlockResize,
  createElementRegistry,
  createValidateDOMAttrsPort,
  defaultCaptionPlaceholder,
} from "../_Utilities";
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
} from "./ImageAdapter-types";

export const createImageAdapter = (
  ...params: CreateImageAdapterParams
): CreateImageAdapterResult => {
  const [
    { captionPlaceholder = defaultCaptionPlaceholder },
    { componentsStore, floatingContainer, scheduler },
  ] = params;

  const blockResizePort = createBlockResize<BlockResizeAnchorName>({
    floatingContainer,
    defaultOptions: defaultBlockResizeOptions,
  });

  const validateDOMAttrsPort = createValidateDOMAttrsPort<ImageAttrsShape>();

  const quickActionsRegistry = createElementRegistry<
    QuickActionsElementContext,
    QuickActionsElementOptions
  >({
    container: floatingContainer,
  });

  const configPort: ImageConfigPort = extendObjectProperties(validateDOMAttrsPort.configPort, {
    get blockResize() {
      return blockResizePort.configPort;
    },

    get captionPlaceholder() {
      return captionPlaceholder;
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

  const publicPort: ImagePublicPort = extendObjectProperties(validateDOMAttrsPort.publicPort, {
    get blockResize() {
      return blockResizePort.publicPort;
    },

    get canSwap() {
      return componentsStore.has(componentsName.sourcePlaceholder);
    },

    registerQuickActionsElement(mount, options) {
      quickActionsRegistry.register(mount, options);
    },
  } satisfies ImagePublicPortProps);

  return { configPort, publicPort };
};
