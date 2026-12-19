import { createDerivedState, createReadableState, extendObjectProperties } from "#utilities";

import { createQuickActionsPort, createUnwrapPort } from "../../_Utilities";
import { defaultQuickActionsElementOptions } from "../TemplateVariableAdapter-default";
import type {
  CreateTemplateVariableHandleParams,
  CreateTemplateVariableHandleResult,
  TemplateVariableConfigHandle,
  TemplateVariableConfigHandleProps,
  TemplateVariablePublicHandle,
  TemplateVariablePublicHandleProps,
} from "./CreateTemplateVariableHandle-types";

/*
 * Creates the handle of one template variable: the config side holds the component, binds its states and
 * creates/removes its quick actions element, the public side reads them and sends commands to it without exposing the
 * component. Returns the config side; the public side reaches the consumer only with the quick actions element.
 */
export const createTemplateVariableHandle = ({
  component,
  scheduler,
  quickActionsRegistry,
}: CreateTemplateVariableHandleParams): CreateTemplateVariableHandleResult => {
  // States
  const fieldNameState = createDerivedState({ initialState: "", scheduler });
  const displayTextState = createDerivedState({ initialState: "", scheduler });

  const fieldName = createReadableState({ state: fieldNameState });
  const displayText = createReadableState({ state: displayTextState });

  const unwrapPort = createUnwrapPort();
  const quickActionsPort = createQuickActionsPort({
    scheduler,
    quickActionsRegistry,
    defaultOptions: defaultQuickActionsElementOptions,
    getContext: () => ({ handle: publicHandle }),
  });

  const configHandle: TemplateVariableConfigHandle = extendObjectProperties(
    unwrapPort.configPort,
    quickActionsPort.configPort,
    {
      get component() {
        return component;
      },

      bindFieldName(params) {
        const unbind = fieldNameState.bind(params);

        return unbind;
      },

      bindDisplayText(params) {
        const unbind = displayTextState.bind(params);

        return unbind;
      },
    } satisfies TemplateVariableConfigHandleProps,
  );

  const publicHandle: TemplateVariablePublicHandle = extendObjectProperties(
    unwrapPort.publicPort,
    quickActionsPort.publicPort,
    {
      get fieldName() {
        return fieldName;
      },

      get displayText() {
        return displayText;
      },
    } satisfies TemplateVariablePublicHandleProps,
  );

  return configHandle;
};
