import type { EmbedAttrsShape } from "#components/Embed";
import { extendObjectProperties } from "#utilities";

import {
  createBlockAlignPort,
  createCaptionPort,
  createDOMAttrsPortNext,
  createQuickActionsPortNext,
  createRemovePort,
  createSwapToSourcePlaceholderPort,
} from "../../_Utilities";
import type {
  CreateEmbedHandleParams,
  CreateEmbedHandleResult,
  EmbedConfigHandle,
  EmbedConfigHandleProps,
  EmbedPublicHandle,
} from "./CreateEmbedHandle-types";

/*
 * Creates the handle of one embed: the config side holds the component, binds its states and creates/removes its quick
 * actions element, the public side reads them and sends commands to it without exposing the component. Returns the
 * config side; the public side reaches the consumer only with the quick actions element.
 */
export const createEmbedHandle = ({
  component,
  scheduler,
  quickActionsRegistry,
}: CreateEmbedHandleParams): CreateEmbedHandleResult => {
  const removePort = createRemovePort();
  const domAttrsPort = createDOMAttrsPortNext<EmbedAttrsShape>({ scheduler });
  const blockAlignPort = createBlockAlignPort({ scheduler });
  const captionPort = createCaptionPort({ scheduler });
  const swapToSourcePlaceholderPort = createSwapToSourcePlaceholderPort();
  const quickActionsPort = createQuickActionsPortNext({
    scheduler,
    quickActionsRegistry,
    getContext: () => publicHandle,
  });

  const configHandle: EmbedConfigHandle = extendObjectProperties(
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
    } satisfies EmbedConfigHandleProps,
  );

  const publicHandle: EmbedPublicHandle = extendObjectProperties(
    removePort.publicPort,
    domAttrsPort.publicPort,
    blockAlignPort.publicPort,
    captionPort.publicPort,
    swapToSourcePlaceholderPort.publicPort,
    quickActionsPort.publicPort,
  );

  return configHandle;
};
