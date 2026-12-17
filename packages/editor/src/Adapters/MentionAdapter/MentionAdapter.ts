import { createEmitter, createProvider, extendObjectProperties } from "#utilities";

import { createCaretMenuPort, createElementRegistry } from "../_Utilities";
import { createMentionHandle } from "./CreateMentionHandle";
import type {
  CreateMentionAdapterParams,
  CreateMentionAdapterResult,
  MentionConfigPort,
  MentionConfigPortProps,
  MentionPublicPort,
  MentionPublicPortProps,
  OnSelectCallbackFn,
  QuickActionsElementContext,
  SelectParams,
  ValidateDisplayTextProviderFn,
} from "./MentionAdapter-types";

export const createMentionAdapter = (
  ...params: CreateMentionAdapterParams
): CreateMentionAdapterResult => {
  const [_settings, { floatingContainer, scheduler }] = params;

  // CommandListeners
  const selectEmitter = createEmitter<OnSelectCallbackFn>();

  // Providers
  const validateDisplayTextProvider =
    createProvider<ValidateDisplayTextProviderFn>("ValidateDisplayText");

  const caretMenuPort = createCaretMenuPort({ floatingContainer, scheduler });

  const quickActionsRegistry = createElementRegistry<QuickActionsElementContext>({
    container: floatingContainer,
  });

  const configPort: MentionConfigPort = extendObjectProperties({}, {
    get caretMenu() {
      return caretMenuPort.configPort;
    },

    onSelect(callback) {
      return selectEmitter.subscribe(callback);
    },

    registerValidateDisplayText(provider) {
      validateDisplayTextProvider.register(provider);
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

    validateDisplayText(displayText) {
      const result = validateDisplayTextProvider.call(displayText);

      return result;
    },

    registerQuickActionsElement(callback) {
      quickActionsRegistry.register(callback);
    },
  } satisfies MentionPublicPortProps);

  return { configPort, publicPort };
};
