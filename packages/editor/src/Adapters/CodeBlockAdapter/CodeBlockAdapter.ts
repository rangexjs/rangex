import {
  createDerivedState,
  createEmitter,
  createProvider,
  createReadableState,
  extendObjectProperties,
} from "#utilities";

import { createElementRegistry, createUnwrapPort } from "../_Utilities";
import type {
  CodeBlockConfigPort,
  CodeBlockConfigPortProps,
  CodeBlockInternals,
  CodeBlockPublicPort,
  CodeBlockPublicPortProps,
  CreateCodeBlockAdapterParams,
  CreateCodeBlockAdapterResult,
  OnInsertCallbackFn,
  OnWrapCallbackFn,
  QuickActionsElementContext,
  QuickActionsElementOptions,
  ValidateLanguageProviderFn,
  ValidateThemeProviderFn,
} from "./CodeBlockAdapter-types";
import { createCodeBlockHandle } from "./CreateCodeBlockHandle";

export const createCodeBlockAdapter = (
  ...params: CreateCodeBlockAdapterParams
): CreateCodeBlockAdapterResult => {
  const [settings, { floatingContainer, scheduler }] = params;

  const internals: CodeBlockInternals = {
    getHighlightInfo: settings.getHighlightInfo ?? null,
  };

  // Providers
  const validateLanguageProvider = createProvider<ValidateLanguageProviderFn>("ValidateLanguage");
  const validateThemeProvider = createProvider<ValidateThemeProviderFn>("ValidateTheme");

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

  const configPort: CodeBlockConfigPort = extendObjectProperties(unwrapPort.configPort, {
    get getHighlightInfo() {
      return internals.getHighlightInfo;
    },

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

    registerValidateLanguage(provider) {
      validateLanguageProvider.register(provider);
    },

    registerValidateTheme(provider) {
      validateThemeProvider.register(provider);
    },

    createHandle(component) {
      const configHandle = createCodeBlockHandle({
        component,
        scheduler,
        quickActionsRegistry,
      });

      return configHandle;
    },
  } satisfies CodeBlockConfigPortProps);

  const publicPort: CodeBlockPublicPort = extendObjectProperties(unwrapPort.publicPort, {
    get canHighlight() {
      return internals.getHighlightInfo !== null;
    },

    get canInsert() {
      return canInsert;
    },

    get canWrap() {
      return canWrap;
    },

    get selectionActive() {
      return selectionActive;
    },

    insert(params) {
      insertEmitter.emit(params);
    },

    wrap(params) {
      wrapEmitter.emit(params);
    },

    validateLanguage(language) {
      const result = validateLanguageProvider.call(language);

      return result;
    },

    validateTheme(theme) {
      const result = validateThemeProvider.call(theme);

      return result;
    },

    registerQuickActionsElement(mount, options) {
      quickActionsRegistry.register(mount, options);
    },
  } satisfies CodeBlockPublicPortProps);

  return { configPort, publicPort };
};
