import { componentsName } from "#constants";
import { createDerivedState, createEmitter, extendObjectProperties } from "#utilities";

import { createFloatingElementRegistry, createRemovePort, createUnwrapPort } from "../_Utilities";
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
} from "./CodeBlockAdapter-types";
import { type CodeBlockPublicHandle, createCodeBlockHandle } from "./CreateCodeBlockHandle";

export const createCodeBlockAdapter = (
  ...params: CreateCodeBlockAdapterParams
): CreateCodeBlockAdapterResult => {
  const [settings, { componentsStore, floatingContainer, scheduler }] = params;

  const { attrValidators: codeBlockAttrValidators } = componentsStore.get(componentsName.codeBlock);

  const internals: CodeBlockInternals = {
    // Providers
    validateLanguageProvider: null,
    validateThemeProvider: null,
    // Rest
    getHighlightInfo: settings.getHighlightInfo ?? null,
  };

  // States
  const canInsertState = createDerivedState({ initialState: false, scheduler });
  const canWrapState = createDerivedState({ initialState: false, scheduler });
  const isSelectionActiveState = createDerivedState({ initialState: false, scheduler });

  // CommandListeners
  const insertEmitter = createEmitter<OnInsertCallbackFn>();
  const wrapEmitter = createEmitter<OnWrapCallbackFn>();

  const removePort = createRemovePort();
  const unwrapPort = createUnwrapPort();

  const quickActionsRegistry = createFloatingElementRegistry<CodeBlockPublicHandle>({
    floatingContainer,
  });

  const configPort: CodeBlockConfigPort = extendObjectProperties(
    removePort.configPort,
    unwrapPort.configPort,
    {
      get getHighlightInfo() {
        return internals.getHighlightInfo;
      },

      get attrValidators() {
        return codeBlockAttrValidators;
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
        internals.validateLanguageProvider = provider;
      },

      registerValidateTheme(provider) {
        internals.validateThemeProvider = provider;
      },

      createHandle(component) {
        const configHandle = createCodeBlockHandle({
          component,
          scheduler,
          quickActionsRegistry,
        });

        return configHandle;
      },
    } satisfies CodeBlockConfigPortProps,
  );

  const publicPort: CodeBlockPublicPort = extendObjectProperties(
    removePort.publicPort,
    unwrapPort.publicPort,
    {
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

      get isSelectionActive() {
        const isSelectionActive = isSelectionActiveState.get();

        return isSelectionActive;
      },

      onCanInsertUpdate(callback) {
        const unsubscribe = canInsertState.subscribe(callback);

        return unsubscribe;
      },

      onCanWrapUpdate(callback) {
        const unsubscribe = canWrapState.subscribe(callback);

        return unsubscribe;
      },

      onIsSelectionActiveUpdate(callback) {
        const unsubscribe = isSelectionActiveState.subscribe(callback);

        return unsubscribe;
      },

      insert(params) {
        insertEmitter.emit(params);
      },

      wrap(params) {
        wrapEmitter.emit(params);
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

      registerQuickActionsElement(callback) {
        quickActionsRegistry.register(callback);
      },
    } satisfies CodeBlockPublicPortProps,
  );

  return { configPort, publicPort };
};
