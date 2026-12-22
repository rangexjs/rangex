import {
  createDerivedState,
  createEmitter,
  createProvider,
  createReadableState,
  extendObjectProperties,
} from "#utilities";

import { createElementRegistry, createUnwrapPort } from "../_Utilities";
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
  QuickActionsElementContext,
  QuickActionsElementOptions,
  ValidatePartialProviderFn,
  ValidateProviderFn,
  WrapParams,
} from "./AccordionItemAdapter-types";
import { createAccordionItemHandle } from "./CreateAccordionItemHandle";

export const createAccordionItemAdapter = (
  ...params: CreateAccordionItemAdapterParams
): CreateAccordionItemAdapterResult => {
  const [_settings, { floatingContainer, scheduler }] = params;

  // Providers
  const validateProvider = createProvider<ValidateProviderFn>("Validate");
  const validatePartialProvider = createProvider<ValidatePartialProviderFn>("ValidatePartial");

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

  const configPort: AccordionItemConfigPort = extendObjectProperties(unwrapPort.configPort, {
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

    registerValidate(provider) {
      validateProvider.register(provider);
    },

    registerValidatePartial(provider) {
      validatePartialProvider.register(provider);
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

    get selectionActive() {
      return selectionActive;
    },

    insert(params: InsertParams) {
      insertEmitter.emit(params);
    },

    wrap(params: WrapParams) {
      wrapEmitter.emit(params);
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
  } satisfies AccordionItemPublicPortProps);

  return { configPort, publicPort };
};
