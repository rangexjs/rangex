import type { ImageAttrsShape } from "#components/Image";
import { extendObjectProperties } from "#utilities";

import {
  createBlockAlignPortNext,
  createCaptionPortNext,
  createDOMAttrsPortNext,
  createQuickActionsPortNext,
  createRemovePort,
  createSwapToSourcePlaceholderPortNext,
} from "../../_Utilities";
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
  const domAttrsPort = createDOMAttrsPortNext<ImageAttrsShape>({ scheduler });
  const blockAlignPort = createBlockAlignPortNext({ scheduler });
  const captionPort = createCaptionPortNext({ scheduler });
  const swapToSourcePlaceholderPort = createSwapToSourcePlaceholderPortNext();
  const quickActionsPort = createQuickActionsPortNext({
    scheduler,
    quickActionsRegistry,
    getContext: () => publicHandle,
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
