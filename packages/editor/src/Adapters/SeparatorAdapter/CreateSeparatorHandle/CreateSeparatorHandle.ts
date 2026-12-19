import { extendObjectProperties } from "#utilities";

import { createQuickActionsPort, createRemovePort } from "../../_Utilities";
import { defaultQuickActionsElementOptions } from "../SeparatorAdapter-default";
import type {
  CreateSeparatorHandleParams,
  CreateSeparatorHandleResult,
  SeparatorConfigHandle,
  SeparatorConfigHandleProps,
  SeparatorPublicHandle,
} from "./CreateSeparatorHandle-types";

/*
 * Creates the handle of one separator: the config side holds the component and creates/removes its quick actions
 * element, the public side sends commands to it without exposing the component. Returns the config side; the public
 * side reaches the consumer only with the quick actions element.
 */
export const createSeparatorHandle = ({
  component,
  scheduler,
  quickActionsRegistry,
}: CreateSeparatorHandleParams): CreateSeparatorHandleResult => {
  const removePort = createRemovePort();
  const quickActionsPort = createQuickActionsPort({
    scheduler,
    quickActionsRegistry,
    defaultOptions: defaultQuickActionsElementOptions,
    getContext: () => ({ handle: publicHandle }),
  });

  const configHandle: SeparatorConfigHandle = extendObjectProperties(
    removePort.configPort,
    quickActionsPort.configPort,
    {
      get component() {
        return component;
      },
    } satisfies SeparatorConfigHandleProps,
  );

  const publicHandle: SeparatorPublicHandle = extendObjectProperties(
    removePort.publicPort,
    quickActionsPort.publicPort,
  );

  return configHandle;
};
