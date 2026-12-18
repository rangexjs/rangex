import { componentsName } from "#constants";
import {
  createDerivedState,
  createEmitter,
  createReadableState,
  extendObjectProperties,
} from "#utilities";

import { createElementRegistry, createUnwrapPort } from "../_Utilities";
import { createTableHandle } from "./CreateTableHandle";
import type {
  AxisElementContext,
  ContextMenuElementContext,
  CreateTableAdapterParams,
  CreateTableAdapterResult,
  OnInsertCallbackFn,
  QuickActionsElementContext,
  TableConfigPort,
  TableConfigPortProps,
  TablePublicPort,
  TablePublicPortProps,
} from "./TableAdapter-types";

export const createTableAdapter = (
  ...params: CreateTableAdapterParams
): CreateTableAdapterResult => {
  const [_settings, { componentsStore, floatingContainer, scheduler }] = params;

  const { limits: tableLimits } = componentsStore.get(componentsName.table);

  // States
  const canInsertState = createDerivedState({ initialState: false, scheduler });
  const selectionActiveState = createDerivedState({ initialState: false, scheduler });

  const canInsert = createReadableState({ state: canInsertState });
  const selectionActive = createReadableState({ state: selectionActiveState });

  // CommandListeners
  const insertEmitter = createEmitter<OnInsertCallbackFn>();

  const unwrapPort = createUnwrapPort();

  const quickActionsRegistry = createElementRegistry<QuickActionsElementContext>({
    container: floatingContainer,
  });
  const contextMenuRegistry = createElementRegistry<ContextMenuElementContext>({
    container: floatingContainer,
  });
  const edgeHandleRegistry = createElementRegistry<AxisElementContext>({
    container: floatingContainer,
  });
  const gripRegistry = createElementRegistry<AxisElementContext>({
    container: floatingContainer,
  });

  const configPort: TableConfigPort = extendObjectProperties(unwrapPort.configPort, {
    get limits() {
      return tableLimits;
    },

    bindCanInsert(params) {
      const unbind = canInsertState.bind(params);

      return unbind;
    },

    bindSelectionActive(params) {
      const unbind = selectionActiveState.bind(params);

      return unbind;
    },

    onInsert(callback) {
      return insertEmitter.subscribe(callback);
    },

    createHandle(component) {
      const configHandle = createTableHandle({
        component,
        scheduler,
        quickActionsRegistry,
        contextMenuRegistry,
        edgeHandleRegistry,
        gripRegistry,
      });

      return configHandle;
    },
  } satisfies TableConfigPortProps);

  const publicPort: TablePublicPort = extendObjectProperties(unwrapPort.publicPort, {
    get limits() {
      return tableLimits;
    },

    get canInsert() {
      return canInsert;
    },

    get selectionActive() {
      return selectionActive;
    },

    insert(params) {
      insertEmitter.emit(params);
    },

    registerQuickActionsElement(callback) {
      quickActionsRegistry.register(callback);
    },

    registerContextMenuElement(callback) {
      contextMenuRegistry.register(callback);
    },

    registerEdgeHandleElement(callback) {
      edgeHandleRegistry.register(callback);
    },

    registerGripElement(callback) {
      gripRegistry.register(callback);
    },
  } satisfies TablePublicPortProps);

  return { configPort, publicPort };
};
