import type { ListLocalName } from "@rangex/core";

import {
  createDerivedState,
  createEmitter,
  createReadableState,
  createWritableState,
  extendObjectProperties,
} from "#utilities";

import { createElementRegistry, createUnwrapPort } from "../_Utilities";
import { createListHandle } from "./CreateListHandle";
import type {
  CreateListAdapterParams,
  CreateListAdapterResult,
  ListConfigPort,
  ListConfigPortProps,
  ListPublicPort,
  ListPublicPortProps,
  OnInsertCallbackFn,
  OnSetLocalNameCallbackFn,
  OnWrapCallbackFn,
  QuickActionsElementContext,
  QuickActionsElementOptions,
} from "./ListAdapter-types";

export const createListAdapter = (...params: CreateListAdapterParams): CreateListAdapterResult => {
  const [_settings, { floatingContainer, scheduler }] = params;

  // States
  const canInsertState = createDerivedState({ initialState: false, scheduler });
  const canWrapState = createDerivedState({ initialState: false, scheduler });
  const selectionActiveState = createDerivedState({ initialState: false, scheduler });
  const localNameState = createDerivedState<ListLocalName | null>({
    initialState: null,
    scheduler,
  });

  // CommandListeners
  const insertEmitter = createEmitter<OnInsertCallbackFn>();
  const wrapEmitter = createEmitter<OnWrapCallbackFn>();
  const setLocalNameEmitter = createEmitter<OnSetLocalNameCallbackFn>();

  const canInsert = createReadableState({ state: canInsertState });
  const canWrap = createReadableState({ state: canWrapState });
  const selectionActive = createReadableState({ state: selectionActiveState });
  const localName = createWritableState({
    state: localNameState,
    set: (value) => {
      if (value === null) {
        return;
      }

      setLocalNameEmitter.emit(value);
    },
  });

  const unwrapPort = createUnwrapPort();

  const quickActionsRegistry = createElementRegistry<
    QuickActionsElementContext,
    QuickActionsElementOptions
  >({
    container: floatingContainer,
  });

  const configPort: ListConfigPort = extendObjectProperties(unwrapPort.configPort, {
    bindCanInsert(params) {
      const unbind = canInsertState.bind(params);

      return unbind;
    },

    bindCanWrap(params) {
      const unbind = canWrapState.bind(params);

      return unbind;
    },

    bindSelectionActive(params) {
      const unbind = selectionActiveState.bind(params);

      return unbind;
    },

    bindLocalName(params) {
      const unbind = localNameState.bind(params);

      return unbind;
    },

    onInsert(callback) {
      return insertEmitter.subscribe(callback);
    },

    onWrap(callback) {
      return wrapEmitter.subscribe(callback);
    },

    onSetLocalName(callback) {
      return setLocalNameEmitter.subscribe(callback);
    },

    createHandle(component) {
      const configHandle = createListHandle({ component, scheduler, quickActionsRegistry });

      return configHandle;
    },
  } satisfies ListConfigPortProps);

  const publicPort: ListPublicPort = extendObjectProperties(unwrapPort.publicPort, {
    get canInsert() {
      return canInsert;
    },

    get canWrap() {
      return canWrap;
    },

    get selectionActive() {
      return selectionActive;
    },

    get localName() {
      return localName;
    },

    insert(params) {
      insertEmitter.emit(params);
    },

    wrap(params) {
      wrapEmitter.emit(params);
    },

    registerQuickActionsElement(mount, options) {
      quickActionsRegistry.register(mount, options);
    },
  } satisfies ListPublicPortProps);

  return { configPort, publicPort };
};
