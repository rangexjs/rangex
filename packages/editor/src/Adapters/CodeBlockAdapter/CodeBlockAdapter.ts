import type { BlockComponent } from "@rangex/core";

import { componentsName } from "#constants";
import { createDerivedState, createEmitter, extendObjectProperties } from "#utilities";

import {
  createCurrentComponentPort,
  createQuickActionsPort,
  createRemovePort,
  createUnwrapPort,
} from "../_Utilities";
import type {
  CodeBlockConfigPort,
  CodeBlockConfigPortProps,
  CodeBlockInternals,
  CodeBlockPublicPort,
  CodeBlockPublicPortProps,
  CodeBlockTheme,
  CreateCodeBlockAdapterParams,
  CreateCodeBlockAdapterResult,
  OnChangeLanguageCallbackFn,
  OnChangeThemeCallbackFn,
  OnInsertCallbackFn,
  OnWrapCallbackFn,
} from "./CodeBlockAdapter-types";

export const createCodeBlockAdapter = (
  ...params: CreateCodeBlockAdapterParams
): CreateCodeBlockAdapterResult => {
  const [settings, { componentsStore, floatingContainer, scheduler }] = params;

  const { attrValidators: codeBlockAttrValidators } = componentsStore.get(componentsName.codeBlock);

  const internals: CodeBlockInternals = {
    // Providers
    plainTextProvider: null,
    validateLanguageProvider: null,
    validateThemeProvider: null,
    // Rest
    getHighlightInfo: settings.getHighlightInfo ?? null,
  };

  // States
  const languageState = createDerivedState<string | null>({ initialState: null, scheduler });
  const themeState = createDerivedState<CodeBlockTheme | null>({ initialState: null, scheduler });
  const canInsertState = createDerivedState({ initialState: false, scheduler });
  const canWrapState = createDerivedState({ initialState: false, scheduler });

  // CommandListeners
  const insertEmitter = createEmitter<OnInsertCallbackFn>();
  const wrapEmitter = createEmitter<OnWrapCallbackFn>();
  const changeLanguageEmitter = createEmitter<OnChangeLanguageCallbackFn>();
  const changeThemeEmitter = createEmitter<OnChangeThemeCallbackFn>();

  const removePort = createRemovePort();
  const unwrapPort = createUnwrapPort();
  const currentComponentPort = createCurrentComponentPort<BlockComponent>();
  const quickActionsPort = createQuickActionsPort({ floatingContainer });

  const configPort: CodeBlockConfigPort = extendObjectProperties(
    removePort.configPort,
    unwrapPort.configPort,
    currentComponentPort.configPort,
    {
      get quickActions() {
        return quickActionsPort.configPort;
      },

      get getHighlightInfo() {
        return internals.getHighlightInfo;
      },

      get attrValidators() {
        return codeBlockAttrValidators;
      },

      bindLanguage(params) {
        const unbind = languageState.bind(params);

        return unbind;
      },

      bindTheme(params) {
        const unbind = themeState.bind(params);

        return unbind;
      },

      bindCanInsert(params) {
        const unbind = canInsertState.bind(params);

        return unbind;
      },

      bindCanWrap(params) {
        const unbind = canWrapState.bind(params);

        return unbind;
      },

      onInsert(callback) {
        return insertEmitter.subscribe(callback);
      },

      onWrap(callback) {
        return wrapEmitter.subscribe(callback);
      },

      onChangeLanguage(callback) {
        return changeLanguageEmitter.subscribe(callback);
      },

      onChangeTheme(callback) {
        return changeThemeEmitter.subscribe(callback);
      },

      registerPlainTextProvider(provider) {
        internals.plainTextProvider = provider;
      },

      registerValidateLanguage(provider) {
        internals.validateLanguageProvider = provider;
      },

      registerValidateTheme(provider) {
        internals.validateThemeProvider = provider;
      },
    } satisfies CodeBlockConfigPortProps,
  );

  const publicPort: CodeBlockPublicPort = extendObjectProperties(
    removePort.publicPort,
    unwrapPort.publicPort,
    currentComponentPort.publicPort,
    {
      get quickActions() {
        return quickActionsPort.publicPort;
      },

      get canHighlight() {
        return internals.getHighlightInfo !== null;
      },

      get canInsert() {
        const canInsert = canInsertState.get();

        return canInsert;
      },

      get canWrap() {
        const canWrap = canWrapState.get();

        return canWrap;
      },

      get language() {
        const language = languageState.get();

        return language;
      },

      get theme() {
        const theme = themeState.get();

        return theme;
      },

      onCanInsertUpdate(callback) {
        const unsubscribe = canInsertState.subscribe(callback);

        return unsubscribe;
      },

      onCanWrapUpdate(callback) {
        const unsubscribe = canWrapState.subscribe(callback);

        return unsubscribe;
      },

      onLanguageUpdate(callback) {
        const unsubscribe = languageState.subscribe(callback);

        return unsubscribe;
      },

      onThemeUpdate(callback) {
        const unsubscribe = themeState.subscribe(callback);

        return unsubscribe;
      },

      insert(params) {
        insertEmitter.emit(params);
      },

      wrap(params) {
        wrapEmitter.emit(params);
      },

      changeLanguage(language) {
        changeLanguageEmitter.emit(language);
      },

      changeTheme(theme) {
        changeThemeEmitter.emit(theme);
      },

      getPlainText() {
        if (!internals.plainTextProvider) {
          throw new Error("Plain text provider wasn't registered.");
        }

        return internals.plainTextProvider();
      },

      validateLanguage(language) {
        if (!internals.validateLanguageProvider) {
          throw new Error("ValidateLanguage provider wasn't registered.");
        }

        return internals.validateLanguageProvider(language);
      },

      validateTheme(theme) {
        if (!internals.validateThemeProvider) {
          throw new Error("ValidateTheme provider wasn't registered.");
        }

        return internals.validateThemeProvider(theme);
      },
    } satisfies CodeBlockPublicPortProps,
  );

  return { configPort, publicPort };
};
