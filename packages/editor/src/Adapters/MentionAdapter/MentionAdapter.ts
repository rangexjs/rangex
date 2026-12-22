import { createEmitter, createProvider, extendObjectProperties } from "#utilities";

import { createCaretMenuPort, createElementRegistry } from "../_Utilities";
import { createMentionHandle } from "./CreateMentionHandle";
import { defaultCaretMenuOptions } from "./MentionAdapter-default";
import type {
  CreateMentionAdapterParams,
  CreateMentionAdapterResult,
  MentionConfigPort,
  MentionConfigPortProps,
  MentionPublicPort,
  MentionPublicPortProps,
  OnSelectCallbackFn,
  QuickActionsElementContext,
  QuickActionsElementOptions,
  SelectParams,
  ValidatePartialProviderFn,
  ValidateProviderFn,
} from "./MentionAdapter-types";

export const createMentionAdapter = (
  ...params: CreateMentionAdapterParams
): CreateMentionAdapterResult => {
  const [_settings, { floatingContainer, scheduler }] = params;

  // CommandListeners
  const selectEmitter = createEmitter<OnSelectCallbackFn>();

  // Providers
  const validateProvider = createProvider<ValidateProviderFn>("Validate");
  const validatePartialProvider = createProvider<ValidatePartialProviderFn>("ValidatePartial");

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

  const configPort: MentionConfigPort = extendObjectProperties({}, {
    get caretMenu() {
      return caretMenuPort.configPort;
    },

    onSelect(callback) {
      return selectEmitter.subscribe(callback);
    },

    registerValidate(provider) {
      validateProvider.register(provider);
    },

    registerValidatePartial(provider) {
      validatePartialProvider.register(provider);
    },

    createHandle(component) {
      const configHandle = createMentionHandle({ component, scheduler, quickActionsRegistry });

      return configHandle;
    },
  } satisfies MentionConfigPortProps);

  const publicPort: MentionPublicPort = extendObjectProperties({}, {
    get caretMenu() {
      return caretMenuPort.publicPort;
    },

    select(params: SelectParams) {
      selectEmitter.emit(params);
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
  } satisfies MentionPublicPortProps);

  return { configPort, publicPort };
};
