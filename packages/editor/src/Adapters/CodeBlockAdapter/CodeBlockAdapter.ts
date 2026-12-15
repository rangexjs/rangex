import {
  createDerivedState,
  createEmitter,
  createProvider,
  createReadableState,
  extendObjectProperties,
} from "#utilities";

import { createFloatingElementRegistry, createUnwrapPort } from "../_Utilities";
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
  ValidateLanguageProviderFn,
  ValidateThemeProviderFn,
} from "./CodeBlockAdapter-types";
import { type CodeBlockPublicHandle, createCodeBlockHandle } from "./CreateCodeBlockHandle";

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
  const isSelectionActiveState = createDerivedState({ initialState: false, scheduler });

  const canInsert = createReadableState({ state: canInsertState });
  const canWrap = createReadableState({ state: canWrapState });
  const isSelectionActive = createReadableState({ state: isSelectionActiveState });

  // CommandListeners
  const insertEmitter = createEmitter<OnInsertCallbackFn>();
  const wrapEmitter = createEmitter<OnWrapCallbackFn>();

  const unwrapPort = createUnwrapPort();

  const quickActionsRegistry = createFloatingElementRegistry<CodeBlockPublicHandle>({
    floatingContainer,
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

    get isSelectionActive() {
      return isSelectionActive;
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

    registerQuickActionsElement(callback) {
      quickActionsRegistry.register(callback);
    },
  } satisfies CodeBlockPublicPortProps);

  return { configPort, publicPort };
};
