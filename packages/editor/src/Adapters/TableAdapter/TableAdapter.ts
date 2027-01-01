import { componentsName } from "#constants";
import {
  createDerivedState,
  createEmitter,
  createProvider,
  createReadableState,
  extendObjectProperties,
} from "#utilities";

import { createElementRegistry, createUnwrapPort } from "../_Utilities";
import { createTableHandle } from "./CreateTableHandle";
import type {
  AxisElementContext,
  ContextMenuElementContext,
  ContextMenuElementOptions,
  CreateTableAdapterParams,
  CreateTableAdapterResult,
  EdgeHandleElementOptions,
  GripElementOptions,
  OnInsertCallbackFn,
  QuickActionsElementContext,
  QuickActionsElementOptions,
  TableConfigPort,
  TableConfigPortProps,
  TablePublicPort,
  TablePublicPortProps,
  TouchCellSelectElementContext,
  TouchCellSelectElementOptions,
  ValidatePartialProviderFn,
  ValidateProviderFn,
} from "./TableAdapter-types";

export const createTableAdapter = (
  ...params: CreateTableAdapterParams
): CreateTableAdapterResult => {
  const [settings, { componentsStore, floatingContainer, scheduler }] = params;

  const { limits: tableLimits } = componentsStore.get(componentsName.table);

  const headerColumnMode = settings.headerColumnMode ?? "first";

  // Providers
  const validateProvider = createProvider<ValidateProviderFn>("Validate");
  const validatePartialProvider = createProvider<ValidatePartialProviderFn>("ValidatePartial");

  // States
  const canInsertState = createDerivedState({ initialState: false, scheduler });
  const selectionActiveState = createDerivedState({ initialState: false, scheduler });

  const canInsert = createReadableState({ state: canInsertState });
  const selectionActive = createReadableState({ state: selectionActiveState });

  // CommandListeners
  const insertEmitter = createEmitter<OnInsertCallbackFn>();

  const unwrapPort = createUnwrapPort();

  const quickActionsRegistry = createElementRegistry<
    QuickActionsElementContext,
    QuickActionsElementOptions
  >({
    container: floatingContainer,
  });
  const contextMenuRegistry = createElementRegistry<
    ContextMenuElementContext,
    ContextMenuElementOptions
  >({
    container: floatingContainer,
  });
  const edgeHandleRegistry = createElementRegistry<AxisElementContext, EdgeHandleElementOptions>({
    container: floatingContainer,
  });
  const gripRegistry = createElementRegistry<AxisElementContext, GripElementOptions>({
    container: floatingContainer,
  });
  const touchCellSelectRegistry = createElementRegistry<
    TouchCellSelectElementContext,
    TouchCellSelectElementOptions
  >({
    container: floatingContainer,
  });

  const configPort: TableConfigPort = extendObjectProperties(unwrapPort.configPort, {
    get limits() {
      return tableLimits;
    },

    get headerColumnMode() {
      return headerColumnMode;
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

    registerValidate(provider) {
      validateProvider.register(provider);
    },

    registerValidatePartial(provider) {
      validatePartialProvider.register(provider);
    },

    createHandle(component) {
      const configHandle = createTableHandle({
        component,
        scheduler,
        quickActionsRegistry,
        contextMenuRegistry,
        edgeHandleRegistry,
        gripRegistry,
        touchCellSelectRegistry,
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

    validate(params) {
      const result = validateProvider.call(params);

      return result;
    },

    validatePartial(params) {
      const result = validatePartialProvider.call(params);

      return result;
    },

    registerQuickActionsElement(mount, options) {
      quickActionsRegistry.register(mount, options);
    },

    registerContextMenuElement(mount, options) {
      contextMenuRegistry.register(mount, options);
    },

    registerEdgeHandleElement(mount, options) {
      edgeHandleRegistry.register(mount, options);
    },

    registerGripElement(mount, options) {
      gripRegistry.register(mount, options);
    },

    registerTouchCellSelectElement(mount, options) {
      touchCellSelectRegistry.register(mount, options);
    },
  } satisfies TablePublicPortProps);

  return { configPort, publicPort };
};
