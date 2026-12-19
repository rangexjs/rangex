import {
  createDerivedState,
  createEmitter,
  createReadableState,
  extendObjectProperties,
} from "#utilities";

import { createElementRegistry, createUnwrapPort } from "../_Utilities";
import type {
  BlockQuoteConfigPort,
  BlockQuoteConfigPortProps,
  BlockQuotePublicPort,
  BlockQuotePublicPortProps,
  CreateBlockQuoteAdapterParams,
  CreateBlockQuoteAdapterResult,
  OnInsertCallbackFn,
  OnWrapCallbackFn,
  QuickActionsElementContext,
  QuickActionsElementOptions,
} from "./BlockQuoteAdapter-types";
import { createBlockQuoteHandle } from "./CreateBlockQuoteHandle";

export const createBlockQuoteAdapter = (
  ...params: CreateBlockQuoteAdapterParams
): CreateBlockQuoteAdapterResult => {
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

  const configPort: BlockQuoteConfigPort = extendObjectProperties(unwrapPort.configPort, {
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
      const configHandle = createBlockQuoteHandle({ component, scheduler, quickActionsRegistry });

      return configHandle;
    },
  } satisfies BlockQuoteConfigPortProps);

  const publicPort: BlockQuotePublicPort = extendObjectProperties(unwrapPort.publicPort, {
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
  } satisfies BlockQuotePublicPortProps);

  return { configPort, publicPort };
};
