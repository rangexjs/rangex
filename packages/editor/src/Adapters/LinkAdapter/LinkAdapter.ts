import {
  createDerivedState,
  createEmitter,
  createProvider,
  createReadableState,
  extendObjectProperties,
} from "#utilities";

import { createElementRegistry, createSelectionMenuPort } from "../_Utilities";
import { createLinkHandle } from "./CreateLinkHandle";
import { defaultSelectionMenuOptions } from "./LinkAdapter-default";
import type {
  CreateLinkAdapterParams,
  CreateLinkAdapterResult,
  DisplayTextProviderFn,
  InlineMenuElementContext,
  InlineMenuElementOptions,
  InsertParams,
  LinkConfigPort,
  LinkConfigPortProps,
  LinkPublicPort,
  LinkPublicPortProps,
  OnInsertCallbackFn,
  ValidatePartialProviderFn,
  ValidateProviderFn,
} from "./LinkAdapter-types";

export const createLinkAdapter = (...params: CreateLinkAdapterParams): CreateLinkAdapterResult => {
  const [_settings, { floatingContainer, scheduler }] = params;

  // States
  const canInsertState = createDerivedState({ initialState: false, scheduler });
  const selectionActiveState = createDerivedState({ initialState: false, scheduler });

  const canInsert = createReadableState({ state: canInsertState });
  const selectionActive = createReadableState({ state: selectionActiveState });

  // CommandListeners
  const insertEmitter = createEmitter<OnInsertCallbackFn>();

  // Providers
  const displayTextProvider = createProvider<DisplayTextProviderFn>("DisplayText");
  const validateProvider = createProvider<ValidateProviderFn>("Validate");
  const validatePartialProvider = createProvider<ValidatePartialProviderFn>("ValidatePartial");

  const selectionMenuPort = createSelectionMenuPort({
    floatingContainer,
    scheduler,
    defaultOptions: defaultSelectionMenuOptions,
  });

  const inlineMenuRegistry = createElementRegistry<
    InlineMenuElementContext,
    InlineMenuElementOptions
  >({
    container: floatingContainer,
  });

  const configPort: LinkConfigPort = extendObjectProperties({}, {
    get selectionMenu() {
      return selectionMenuPort.configPort;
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

    registerDisplayText(provider) {
      displayTextProvider.register(provider);
    },

    registerValidate(provider) {
      validateProvider.register(provider);
    },

    registerValidatePartial(provider) {
      validatePartialProvider.register(provider);
    },

    createHandle(component) {
      const configHandle = createLinkHandle({ component, scheduler, inlineMenuRegistry });

      return configHandle;
    },
  } satisfies LinkConfigPortProps);

  const publicPort: LinkPublicPort = extendObjectProperties({}, {
    get canInsert() {
      return canInsert;
    },

    get selectionActive() {
      return selectionActive;
    },

    get selectionMenu() {
      return selectionMenuPort.publicPort;
    },

    insert(params: InsertParams) {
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

    getDisplayText() {
      const displayText = displayTextProvider.call();

      return displayText;
    },

    registerInlineMenuElement(mount, options) {
      inlineMenuRegistry.register(mount, options);
    },
  } satisfies LinkPublicPortProps);

  return { configPort, publicPort };
};
