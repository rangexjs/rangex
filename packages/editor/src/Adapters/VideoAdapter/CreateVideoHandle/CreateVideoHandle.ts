import type { VideoAttrsShape } from "#components/Video";
import { extendObjectProperties } from "#utilities";

import {
  createBlockAlignPort,
  createCaptionPort,
  createDOMAttrsPort,
  createQuickActionsPort,
  createRemovePort,
  createSwapToSourcePlaceholderPort,
} from "../../_Utilities";
import { defaultQuickActionsElementOptions } from "../VideoAdapter-default";
import type {
  CreateVideoHandleParams,
  CreateVideoHandleResult,
  VideoConfigHandle,
  VideoConfigHandleProps,
  VideoPublicHandle,
} from "./CreateVideoHandle-types";

/*
 * Creates the handle of one video: the config side holds the component, binds its states and creates/removes its quick
 * actions element, the public side reads them and sends commands to it without exposing the component. Returns the
 * config side; the public side reaches the consumer only with the quick actions element.
 */
export const createVideoHandle = ({
  component,
  scheduler,
  quickActionsRegistry,
}: CreateVideoHandleParams): CreateVideoHandleResult => {
  const removePort = createRemovePort();
  const domAttrsPort = createDOMAttrsPort<VideoAttrsShape>({ scheduler });
  const blockAlignPort = createBlockAlignPort({ scheduler });
  const captionPort = createCaptionPort({ scheduler });
  const swapToSourcePlaceholderPort = createSwapToSourcePlaceholderPort();
  const quickActionsPort = createQuickActionsPort({
    scheduler,
    quickActionsRegistry,
    defaultOptions: defaultQuickActionsElementOptions,
    getContext: () => ({ handle: publicHandle }),
  });

  const configHandle: VideoConfigHandle = extendObjectProperties(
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
    } satisfies VideoConfigHandleProps,
  );

  const publicHandle: VideoPublicHandle = extendObjectProperties(
    removePort.publicPort,
    domAttrsPort.publicPort,
    blockAlignPort.publicPort,
    captionPort.publicPort,
    swapToSourcePlaceholderPort.publicPort,
    quickActionsPort.publicPort,
  );

  return configHandle;
};
