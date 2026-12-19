import { extendObjectProperties } from "#utilities";

import { createQuickActionsPort, createRemovePort } from "../../_Utilities";
import { defaultQuickActionsElementOptions } from "../BlockQuoteAdapter-default";
import type {
  BlockQuoteConfigHandle,
  BlockQuoteConfigHandleProps,
  BlockQuotePublicHandle,
  CreateBlockQuoteHandleParams,
  CreateBlockQuoteHandleResult,
} from "./CreateBlockQuoteHandle-types";

/*
 * Creates the handle of one block quote: the config side holds the component and creates/removes its quick actions
 * element, the public side sends commands to it without exposing the component. Returns the config side; the public
 * side reaches the consumer only with the quick actions element.
 */
export const createBlockQuoteHandle = ({
  component,
  scheduler,
  quickActionsRegistry,
}: CreateBlockQuoteHandleParams): CreateBlockQuoteHandleResult => {
  const removePort = createRemovePort();
  const quickActionsPort = createQuickActionsPort({
    scheduler,
    quickActionsRegistry,
    defaultOptions: defaultQuickActionsElementOptions,
    getContext: () => ({ handle: publicHandle }),
  });

  const configHandle: BlockQuoteConfigHandle = extendObjectProperties(
    removePort.configPort,
    quickActionsPort.configPort,
    {
      get component() {
        return component;
      },
    } satisfies BlockQuoteConfigHandleProps,
  );

  const publicHandle: BlockQuotePublicHandle = extendObjectProperties(
    removePort.publicPort,
    quickActionsPort.publicPort,
  );

  return configHandle;
};
