import {
  TemplateVariable as TemplateVariableFactory,
  type TemplateVariableSettings,
} from "@rangex/editor/template-variable";

import { TemplateVariableCaretMenu } from "#features";

import type { Extension } from "../_Utilities";
import type { TemplateVariableUISettings } from "./TemplateVariable-types";

export const TemplateVariable = <FieldName extends string>(
  settings: TemplateVariableSettings<FieldName>,
  uiSettings: TemplateVariableUISettings<NoInfer<FieldName>>,
): Extension => {
  return {
    createAdapter: () => TemplateVariableFactory(settings),
    components: {
      floatingComponents: [TemplateVariableCaretMenu],
      statusBarComponents: [],
    },
    uiOptions: {
      templateVariable: uiSettings,
    },
  };
};
