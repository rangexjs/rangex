import {
  createDerivedState,
  createEmitter,
  createProvider,
  extendObjectProperties,
} from "#utilities";

import { createRemovePort } from "../../_Utilities";
import type {
  CodeBlockTheme,
  OnChangeLanguageCallbackFn,
  OnChangeThemeCallbackFn,
  PlainTextProviderFn,
} from "../CodeBlockAdapter-types";
import type {
  CodeBlockConfigHandle,
  CodeBlockConfigHandleProps,
  CodeBlockHandleInternals,
  CodeBlockPublicHandle,
  CodeBlockPublicHandleProps,
  CreateCodeBlockHandleParams,
  CreateCodeBlockHandleResult,
} from "./CreateCodeBlockHandle-types";

/*
 * Creates the handle of one code block: the config side holds the component, binds its states and creates/removes its
 * quick actions element, the public side reads them and sends commands to it without exposing the component. Returns the
 * config side; the public side reaches the consumer only with the quick actions element.
 */
export const createCodeBlockHandle = ({
  component,
  scheduler,
  quickActionsRegistry,
}: CreateCodeBlockHandleParams): CreateCodeBlockHandleResult => {
  const internals: CodeBlockHandleInternals = {
    quickActionsElement: null,
  };

  // Providers
  const plainTextProvider = createProvider<PlainTextProviderFn>("PlainText");

  // States
  const languageState = createDerivedState<string | null>({ initialState: null, scheduler });
  const themeState = createDerivedState<CodeBlockTheme | null>({ initialState: null, scheduler });
  const isQuickActionsOpenState = createDerivedState({ initialState: false, scheduler });

  // CommandListeners
  const changeLanguageEmitter = createEmitter<OnChangeLanguageCallbackFn>();
  const changeThemeEmitter = createEmitter<OnChangeThemeCallbackFn>();

  const removePort = createRemovePort();

  const configHandle: CodeBlockConfigHandle = extendObjectProperties(removePort.configPort, {
    get component() {
      return component;
    },

    bindLanguage(params) {
      const unbind = languageState.bind(params);

      return unbind;
    },

    bindTheme(params) {
      const unbind = themeState.bind(params);

      return unbind;
    },

    bindIsQuickActionsOpen(params) {
      const unbind = isQuickActionsOpenState.bind(params);

      return unbind;
    },

    onChangeLanguage(callback) {
      const unsubscribe = changeLanguageEmitter.subscribe(callback);

      return unsubscribe;
    },

    onChangeTheme(callback) {
      const unsubscribe = changeThemeEmitter.subscribe(callback);

      return unsubscribe;
    },

    registerPlainTextProvider(provider) {
      plainTextProvider.register(provider);
    },

    createQuickActionsElement() {
      if (internals.quickActionsElement) {
        throw new Error("QuickActions element was already created.");
      }

      const element = quickActionsRegistry.create(publicHandle);

      internals.quickActionsElement = element;

      return element;
    },

    removeQuickActionsElement() {
      if (!internals.quickActionsElement) {
        throw new Error("QuickActions element wasn't created.");
      }

      quickActionsRegistry.remove(internals.quickActionsElement);

      internals.quickActionsElement = null;
    },
  } satisfies CodeBlockConfigHandleProps);

  const publicHandle: CodeBlockPublicHandle = extendObjectProperties(removePort.publicPort, {
    get language() {
      const language = languageState.get();

      return language;
    },

    get theme() {
      const theme = themeState.get();

      return theme;
    },

    get isQuickActionsOpen() {
      const isQuickActionsOpen = isQuickActionsOpenState.get();

      return isQuickActionsOpen;
    },

    onLanguageUpdate(callback) {
      const unsubscribe = languageState.subscribe(callback);

      return unsubscribe;
    },

    onThemeUpdate(callback) {
      const unsubscribe = themeState.subscribe(callback);

      return unsubscribe;
    },

    onIsQuickActionsOpenUpdate(callback) {
      const unsubscribe = isQuickActionsOpenState.subscribe(callback);

      return unsubscribe;
    },

    changeLanguage(language) {
      changeLanguageEmitter.emit(language);
    },

    changeTheme(theme) {
      changeThemeEmitter.emit(theme);
    },

    getPlainText() {
      const plainText = plainTextProvider.call();

      return plainText;
    },
  } satisfies CodeBlockPublicHandleProps);

  return configHandle;
};
