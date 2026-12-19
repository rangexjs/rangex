import type { AccordionItemAttrsShape } from "#components/AccordionItem";
import { extendObjectProperties } from "#utilities";

import { createDOMAttrsPort, createQuickActionsPort, createRemovePort } from "../../_Utilities";
import { defaultQuickActionsElementOptions } from "../AccordionItemAdapter-default";
import type {
  AccordionItemConfigHandle,
  AccordionItemConfigHandleProps,
  AccordionItemPublicHandle,
  CreateAccordionItemHandleParams,
  CreateAccordionItemHandleResult,
} from "./CreateAccordionItemHandle-types";

/*
 * Creates the handle of one accordion item: the config side holds the component, binds its states and creates/removes
 * its quick actions element, the public side reads them and sends commands to it without exposing the component. Returns
 * the config side; the public side reaches the consumer only with the quick actions element.
 */
export const createAccordionItemHandle = ({
  component,
  scheduler,
  quickActionsRegistry,
}: CreateAccordionItemHandleParams): CreateAccordionItemHandleResult => {
  const removePort = createRemovePort();
  const domAttrsPort = createDOMAttrsPort<AccordionItemAttrsShape>({ scheduler });
  const quickActionsPort = createQuickActionsPort({
    scheduler,
    quickActionsRegistry,
    defaultOptions: defaultQuickActionsElementOptions,
    getContext: () => ({ handle: publicHandle }),
  });

  const configHandle: AccordionItemConfigHandle = extendObjectProperties(
    removePort.configPort,
    domAttrsPort.configPort,
    quickActionsPort.configPort,
    {
      get component() {
        return component;
      },
    } satisfies AccordionItemConfigHandleProps,
  );

  const publicHandle: AccordionItemPublicHandle = extendObjectProperties(
    removePort.publicPort,
    domAttrsPort.publicPort,
    quickActionsPort.publicPort,
  );

  return configHandle;
};
