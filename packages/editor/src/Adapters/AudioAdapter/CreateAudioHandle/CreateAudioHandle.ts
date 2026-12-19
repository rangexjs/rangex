import type { AudioAttrsShape } from "#components/Audio";
import { extendObjectProperties } from "#utilities";

import {
  createBlockAlignPort,
  createCaptionPort,
  createDOMAttrsPort,
  createQuickActionsPort,
  createRemovePort,
  createSwapToSourcePlaceholderPort,
} from "../../_Utilities";
import { defaultQuickActionsElementOptions } from "../AudioAdapter-default";
import type {
  AudioConfigHandle,
  AudioConfigHandleProps,
  AudioPublicHandle,
  CreateAudioHandleParams,
  CreateAudioHandleResult,
} from "./CreateAudioHandle-types";

/*
 * Creates the handle of one audio: the config side holds the component, binds its states and creates/removes its quick
 * actions element, the public side reads them and sends commands to it without exposing the component. Returns the
 * config side; the public side reaches the consumer only with the quick actions element.
 */
export const createAudioHandle = ({
  component,
  scheduler,
  quickActionsRegistry,
}: CreateAudioHandleParams): CreateAudioHandleResult => {
  const removePort = createRemovePort();
  const domAttrsPort = createDOMAttrsPort<AudioAttrsShape>({ scheduler });
  const blockAlignPort = createBlockAlignPort({ scheduler });
  const captionPort = createCaptionPort({ scheduler });
  const swapToSourcePlaceholderPort = createSwapToSourcePlaceholderPort();
  const quickActionsPort = createQuickActionsPort({
    scheduler,
    quickActionsRegistry,
    defaultOptions: defaultQuickActionsElementOptions,
    getContext: () => ({ handle: publicHandle }),
  });

  const configHandle: AudioConfigHandle = extendObjectProperties(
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
    } satisfies AudioConfigHandleProps,
  );

  const publicHandle: AudioPublicHandle = extendObjectProperties(
    removePort.publicPort,
    domAttrsPort.publicPort,
    blockAlignPort.publicPort,
    captionPort.publicPort,
    swapToSourcePlaceholderPort.publicPort,
    quickActionsPort.publicPort,
  );

  return configHandle;
};
