import {
  createDerivedState,
  createEmitter,
  createReadableState,
  extendObjectProperties,
} from "#utilities";

import { createFloatingElementRegistry, createUnwrapPort } from "../_Utilities";
import type {
  AccordionItemConfigPort,
  AccordionItemConfigPortProps,
  AccordionItemPublicPort,
  AccordionItemPublicPortProps,
  CreateAccordionItemAdapterParams,
  CreateAccordionItemAdapterResult,
  InsertParams,
  OnInsertCallbackFn,
  OnWrapCallbackFn,
  WrapParams,
} from "./AccordionItemAdapter-types";
import {
  type AccordionItemPublicHandle,
  createAccordionItemHandle,
} from "./CreateAccordionItemHandle";

export const createAccordionItemAdapter = (
  ...params: CreateAccordionItemAdapterParams
): CreateAccordionItemAdapterResult => {
  const [_settings, { floatingContainer, scheduler }] = params;

  // States
  const canInsertState = createDerivedState({ initialState: false, scheduler });
  const canWrapState = createDerivedState({ initialState: false, scheduler });
  const isSelectionActiveState = createDerivedState({ initialState: false, scheduler });

  const canInsert = createReadableState({ state: canInsertState });
  const canWrap = createReadableState({ state: canWrapState });
  const isSelectionActive = createReadableState({ state: isSelectionActiveState });

  // CommandListeners
  const insertEmitter = createEmitter<OnInsertCallbackFn>();
  const wrapEmitter = createEmitter<OnWrapCallbackFn>();

  const unwrapPort = createUnwrapPort();

  const quickActionsRegistry = createFloatingElementRegistry<AccordionItemPublicHandle>({
    floatingContainer,
  });

  const configPort: AccordionItemConfigPort = extendObjectProperties(unwrapPort.configPort, {
    bindCanInsert(params) {
      const unbind = canInsertState.bind(params);

      return unbind;
    },

    bindCanWrap(params) {
      const unbind = canWrapState.bind(params);

      return unbind;
    },

    bindIsSelectionActive(params) {
      const unbind = isSelectionActiveState.bind(params);

      return unbind;
    },

    onInsert(callback) {
      return insertEmitter.subscribe(callback);
    },

    onWrap(callback) {
      return wrapEmitter.subscribe(callback);
    },

    createHandle(component) {
      const configHandle = createAccordionItemHandle({
        component,
        scheduler,
        quickActionsRegistry,
      });

      return configHandle;
    },
  } satisfies AccordionItemConfigPortProps);

  const publicPort: AccordionItemPublicPort = extendObjectProperties(unwrapPort.publicPort, {
    get canInsert() {
      return canInsert;
    },

    get canWrap() {
      return canWrap;
    },

    get isSelectionActive() {
      return isSelectionActive;
    },

    insert(params: InsertParams) {
      insertEmitter.emit(params);
    },

    wrap(params: WrapParams) {
      wrapEmitter.emit(params);
    },

    registerQuickActionsElement(callback) {
      quickActionsRegistry.register(callback);
    },
  } satisfies AccordionItemPublicPortProps);

  return { configPort, publicPort };
};
