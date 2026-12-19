import { extendObjectProperties } from "#utilities";

import { createQuickActionsPort, createRemovePort } from "../../_Utilities";
import { defaultQuickActionsElementOptions } from "../TodoListAdapter-default";
import type {
  CreateTodoListHandleParams,
  CreateTodoListHandleResult,
  TodoListConfigHandle,
  TodoListConfigHandleProps,
  TodoListPublicHandle,
} from "./CreateTodoListHandle-types";

/*
 * Creates the handle of one todo list: the config side holds the component and creates/removes its quick actions
 * element, the public side sends commands to it without exposing the component. Returns the config side; the public
 * side reaches the consumer only with the quick actions element.
 */
export const createTodoListHandle = ({
  component,
  scheduler,
  quickActionsRegistry,
}: CreateTodoListHandleParams): CreateTodoListHandleResult => {
  const removePort = createRemovePort();
  const quickActionsPort = createQuickActionsPort({
    scheduler,
    quickActionsRegistry,
    defaultOptions: defaultQuickActionsElementOptions,
    getContext: () => ({ handle: publicHandle }),
  });

  const configHandle: TodoListConfigHandle = extendObjectProperties(
    removePort.configPort,
    quickActionsPort.configPort,
    {
      get component() {
        return component;
      },
    } satisfies TodoListConfigHandleProps,
  );

  const publicHandle: TodoListPublicHandle = extendObjectProperties(
    removePort.publicPort,
    quickActionsPort.publicPort,
  );

  return configHandle;
};
