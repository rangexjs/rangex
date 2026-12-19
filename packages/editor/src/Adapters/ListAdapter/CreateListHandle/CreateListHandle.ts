import type { ListLocalName } from "@rangex/core";

import {
  createDerivedState,
  createEmitter,
  createWritableState,
  extendObjectProperties,
} from "#utilities";

import { createQuickActionsPort, createRemovePort } from "../../_Utilities";
import { defaultQuickActionsElementOptions } from "../ListAdapter-default";
import type { OnSetLocalNameCallbackFn } from "../ListAdapter-types";
import type {
  CreateListHandleParams,
  CreateListHandleResult,
  ListConfigHandle,
  ListConfigHandleProps,
  ListPublicHandle,
  ListPublicHandleProps,
} from "./CreateListHandle-types";

/*
 * Creates the handle of one list: the config side holds the component, binds its list type and creates/removes its quick
 * actions element, the public side reads and changes it without exposing the component. Returns the config side; the
 * public side reaches the consumer only with the quick actions element.
 */
export const createListHandle = ({
  component,
  scheduler,
  quickActionsRegistry,
}: CreateListHandleParams): CreateListHandleResult => {
  const localNameState = createDerivedState<ListLocalName>({ initialState: "ul", scheduler });

  const setLocalNameEmitter = createEmitter<OnSetLocalNameCallbackFn>();

  const removePort = createRemovePort();
  const quickActionsPort = createQuickActionsPort({
    scheduler,
    quickActionsRegistry,
    defaultOptions: defaultQuickActionsElementOptions,
    getContext: () => ({ handle: publicHandle }),
  });

  const configHandle: ListConfigHandle = extendObjectProperties(
    removePort.configPort,
    quickActionsPort.configPort,
    {
      get component() {
        return component;
      },

      bindLocalName(params) {
        const unbind = localNameState.bind(params);

        return unbind;
      },

      onSetLocalName(callback) {
        const unsubscribe = setLocalNameEmitter.subscribe(callback);

        return unsubscribe;
      },
    } satisfies ListConfigHandleProps,
  );

  const localName = createWritableState({
    state: localNameState,
    set: (value) => {
      setLocalNameEmitter.emit(value);
    },
  });

  const publicHandle: ListPublicHandle = extendObjectProperties(
    removePort.publicPort,
    quickActionsPort.publicPort,
    {
      get localName() {
        return localName;
      },
    } satisfies ListPublicHandleProps,
  );

  return configHandle;
};
