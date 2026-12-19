import {
  createDerivedState,
  createEmitter,
  createProvider,
  createWritableState,
  extendObjectProperties,
} from "#utilities";

import { createQuickActionsPort, createRemovePort } from "../../_Utilities";
import { defaultQuickActionsElementOptions } from "../CodeBlockAdapter-default";
import type {
  CodeBlockTheme,
  OnSetLanguageCallbackFn,
  OnSetThemeCallbackFn,
  PlainTextProviderFn,
} from "../CodeBlockAdapter-types";
import type {
  CodeBlockConfigHandle,
  CodeBlockConfigHandleProps,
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
  // Providers
  const plainTextProvider = createProvider<PlainTextProviderFn>("PlainText");

  // States
  const languageState = createDerivedState<string | null>({ initialState: null, scheduler });
  const themeState = createDerivedState<CodeBlockTheme | null>({ initialState: null, scheduler });

  // CommandListeners
  const setLanguageEmitter = createEmitter<OnSetLanguageCallbackFn>();
  const setThemeEmitter = createEmitter<OnSetThemeCallbackFn>();

  const removePort = createRemovePort();
  const quickActionsPort = createQuickActionsPort({
    scheduler,
    quickActionsRegistry,
    defaultOptions: defaultQuickActionsElementOptions,
    getContext: () => ({ handle: publicHandle }),
  });

  const configHandle: CodeBlockConfigHandle = extendObjectProperties(
    removePort.configPort,
    quickActionsPort.configPort,
    {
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

      onSetLanguage(callback) {
        const unsubscribe = setLanguageEmitter.subscribe(callback);

        return unsubscribe;
      },

      onSetTheme(callback) {
        const unsubscribe = setThemeEmitter.subscribe(callback);

        return unsubscribe;
      },

      registerPlainTextProvider(provider) {
        plainTextProvider.register(provider);
      },
    } satisfies CodeBlockConfigHandleProps,
  );

  const language = createWritableState({
    state: languageState,
    set: (value) => {
      setLanguageEmitter.emit(value);
    },
  });

  const theme = createWritableState({
    state: themeState,
    set: (value) => {
      setThemeEmitter.emit(value);
    },
  });

  const publicHandle: CodeBlockPublicHandle = extendObjectProperties(
    removePort.publicPort,
    quickActionsPort.publicPort,
    {
      get language() {
        return language;
      },

      get theme() {
        return theme;
      },

      getPlainText() {
        const plainText = plainTextProvider.call();

        return plainText;
      },
    } satisfies CodeBlockPublicHandleProps,
  );

  return configHandle;
};
