import type { ImageAttrsShape } from "#components/Image";
import { extendObjectProperties } from "#utilities";

import {
  createBlockAlignPort,
  createCaptionPort,
  createDOMAttrsPort,
  createQuickActionsPort,
  createRemovePort,
  createSwapToSourcePlaceholderPort,
} from "../../_Utilities";
import { defaultQuickActionsElementOptions } from "../ImageAdapter-default";
import type {
  CreateImageHandleParams,
  CreateImageHandleResult,
  ImageConfigHandle,
  ImageConfigHandleProps,
  ImagePublicHandle,
} from "./CreateImageHandle-types";

/*
 * Creates the handle of one image: the config side holds the component, binds its states and creates/removes its quick
 * actions element, the public side reads them and sends commands to it without exposing the component. Returns the
 * config side; the public side reaches the consumer only with the quick actions element.
 */
export const createImageHandle = ({
  component,
  scheduler,
  quickActionsRegistry,
}: CreateImageHandleParams): CreateImageHandleResult => {
  const removePort = createRemovePort();
  const domAttrsPort = createDOMAttrsPort<ImageAttrsShape>({ scheduler });
  const blockAlignPort = createBlockAlignPort({ scheduler });
  const captionPort = createCaptionPort({ scheduler });
  const swapToSourcePlaceholderPort = createSwapToSourcePlaceholderPort();
  const quickActionsPort = createQuickActionsPort({
    scheduler,
    quickActionsRegistry,
    defaultOptions: defaultQuickActionsElementOptions,
    getContext: () => ({ handle: publicHandle }),
  });

  const configHandle: ImageConfigHandle = extendObjectProperties(
    removePort.configPort,
    domAttrsPort.configPort,
    blockAlignPort.configPort,
    captionPort.configPort,
    swapToSourcePlaceholderPort.configPort,
    quickActionsPort.configPort,
    {
      get component() {
        return component;
      },
    } satisfies ImageConfigHandleProps,
  );

  const publicHandle: ImagePublicHandle = extendObjectProperties(
    removePort.publicPort,
    domAttrsPort.publicPort,
    blockAlignPort.publicPort,
    captionPort.publicPort,
    swapToSourcePlaceholderPort.publicPort,
    quickActionsPort.publicPort,
  );

  return configHandle;
};
