import type { TemplateVariableFields } from "#storage";
import {
  createDerivedState,
  createEmitter,
  createProvider,
  createReadableState,
  createWritableState,
  extendObjectProperties,
} from "#utilities";

import { createCaretMenuPort, createElementRegistry } from "../_Utilities";
import { createTemplateVariableHandle } from "./CreateTemplateVariableHandle";
import { defaultCaretMenuOptions } from "./TemplateVariableAdapter-default";
import type {
  CreateTemplateVariableAdapterParams,
  CreateTemplateVariableAdapterResult,
  InsertParams,
  OnInsertCallbackFn,
  OnSelectCallbackFn,
  OnSetFieldsCallbackFn,
  QuickActionsElementContext,
  QuickActionsElementOptions,
  TemplateVariableConfigPort,
  TemplateVariableConfigPortProps,
  TemplateVariableInternals,
  TemplateVariableItem,
  TemplateVariablePublicPort,
  TemplateVariablePublicPortProps,
  ValidateFieldNameProviderFn,
  ValidateFieldValueProviderFn,
} from "./TemplateVariableAdapter-types";

export const createTemplateVariableAdapter = (
  ...params: CreateTemplateVariableAdapterParams
): CreateTemplateVariableAdapterResult => {
  const [settings, { floatingContainer, scheduler }] = params;

  const internals: TemplateVariableInternals = {
    // Settings
    fieldsConfig: settings.fieldsConfig,
    // Rest
    items: Object.keys(settings.fieldsConfig).map((fieldName) => ({
      fieldName,
    })),
  };

  // States
  const canInsertState = createDerivedState({ initialState: false, scheduler });
  const fieldsState = createDerivedState<TemplateVariableFields>({ initialState: {}, scheduler });

  // CommandListeners
  const insertEmitter = createEmitter<OnInsertCallbackFn>();
  const setFieldsEmitter = createEmitter<OnSetFieldsCallbackFn>();
  const selectEmitter = createEmitter<OnSelectCallbackFn>();

  // Providers
  const validateFieldNameProvider =
    createProvider<ValidateFieldNameProviderFn>("ValidateFieldName");
  const validateFieldValueProvider =
    createProvider<ValidateFieldValueProviderFn>("ValidateFieldValue");

  const canInsert = createReadableState({ state: canInsertState });
  const fields = createWritableState({
    state: fieldsState,
    set: (value) => {
      setFieldsEmitter.emit(value);
    },
  });

  const caretMenuPort = createCaretMenuPort({
    floatingContainer,
    scheduler,
    defaultOptions: defaultCaretMenuOptions,
  });

  const quickActionsRegistry = createElementRegistry<
    QuickActionsElementContext,
    QuickActionsElementOptions
  >({
    container: floatingContainer,
  });

  const configPort: TemplateVariableConfigPort = extendObjectProperties({}, {
    get caretMenu() {
      return caretMenuPort.configPort;
    },

    get fieldsConfig() {
      return internals.fieldsConfig;
    },

    bindCanInsert(params) {
      const unbind = canInsertState.bind(params);

      return unbind;
    },

    bindFields(params) {
      const unbind = fieldsState.bind(params);

      return unbind;
    },

    onInsert(callback) {
      return insertEmitter.subscribe(callback);
    },

    onSetFields(callback) {
      return setFieldsEmitter.subscribe(callback);
    },

    onSelect(callback) {
      return selectEmitter.subscribe(callback);
    },

    registerValidateFieldName(provider) {
      validateFieldNameProvider.register(provider);
    },

    registerValidateFieldValue(provider) {
      validateFieldValueProvider.register(provider);
    },

    createHandle(component) {
      const configHandle = createTemplateVariableHandle({
        component,
        scheduler,
        quickActionsRegistry,
      });

      return configHandle;
    },
  } satisfies TemplateVariableConfigPortProps);

  const publicPort: TemplateVariablePublicPort = extendObjectProperties({}, {
    get caretMenu() {
      return caretMenuPort.publicPort;
    },

    get canInsert() {
      return canInsert;
    },

    get fields() {
      return fields;
    },

    get fieldsConfig() {
      return internals.fieldsConfig;
    },

    get items() {
      return internals.items;
    },

    insert(params: InsertParams) {
      insertEmitter.emit(params);
    },

    select(item: TemplateVariableItem) {
      selectEmitter.emit(item);
    },

    validateFieldName(fieldName) {
      const result = validateFieldNameProvider.call(fieldName);

      return result;
    },

    validateFieldValue(value) {
      const result = validateFieldValueProvider.call(value);

      return result;
    },

    registerQuickActionsElement(mount, options) {
      quickActionsRegistry.register(mount, options);
    },
  } satisfies TemplateVariablePublicPortProps);

  return { configPort, publicPort };
};
