import {
  createDerivedState,
  createEmitter,
  createReadableState,
  extendObjectProperties,
} from "#utilities";

import { createElementRegistry, createUnwrapPort } from "../_Utilities";
import { createTodoListHandle } from "./CreateTodoListHandle";
import type {
  CreateTodoListAdapterParams,
  CreateTodoListAdapterResult,
  OnInsertCallbackFn,
  OnWrapCallbackFn,
  QuickActionsElementContext,
  QuickActionsElementOptions,
  TodoListConfigPort,
  TodoListConfigPortProps,
  TodoListPublicPort,
  TodoListPublicPortProps,
} from "./TodoListAdapter-types";

export const createTodoListAdapter = (
  ...params: CreateTodoListAdapterParams
): CreateTodoListAdapterResult => {
  const [_settings, { floatingContainer, scheduler }] = params;

  // States
  const canInsertState = createDerivedState({ initialState: false, scheduler });
  const canWrapState = createDerivedState({ initialState: false, scheduler });
  const selectionActiveState = createDerivedState({ initialState: false, scheduler });

  const canInsert = createReadableState({ state: canInsertState });
  const canWrap = createReadableState({ state: canWrapState });
  const selectionActive = createReadableState({ state: selectionActiveState });

  // CommandListeners
  const insertEmitter = createEmitter<OnInsertCallbackFn>();
  const wrapEmitter = createEmitter<OnWrapCallbackFn>();

  const unwrapPort = createUnwrapPort();

  const quickActionsRegistry = createElementRegistry<
    QuickActionsElementContext,
    QuickActionsElementOptions
  >({
    container: floatingContainer,
  });

  const configPort: TodoListConfigPort = extendObjectProperties(unwrapPort.configPort, {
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

    onInsert(callback) {
      return insertEmitter.subscribe(callback);
    },

    onWrap(callback) {
      return wrapEmitter.subscribe(callback);
    },

    createHandle(component) {
      const configHandle = createTodoListHandle({ component, scheduler, quickActionsRegistry });

      return configHandle;
    },
  } satisfies TodoListConfigPortProps);

  const publicPort: TodoListPublicPort = extendObjectProperties(unwrapPort.publicPort, {
    get canInsert() {
      return canInsert;
    },

    get canWrap() {
      return canWrap;
    },

    get selectionActive() {
      return selectionActive;
    },

    insert() {
      insertEmitter.emit();
    },

    wrap() {
      wrapEmitter.emit();
    },

    registerQuickActionsElement(mount, options) {
      quickActionsRegistry.register(mount, options);
    },
  } satisfies TodoListPublicPortProps);

  return { configPort, publicPort };
};
