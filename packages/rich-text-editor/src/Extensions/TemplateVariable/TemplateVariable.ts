import { TemplateVariable as TemplateVariableFactory } from "@rangex/editor/template-variable";

import { toolbarButtonsName } from "#constants";
import { TemplateVariableCaretMenu, TemplateVariableToolbarButton } from "#features";

import type { Extension } from "../_Utilities";
import type {
  TemplateVariableExtensionSettings,
  TemplateVariableUISettings,
} from "./TemplateVariable-types";

export const TemplateVariable = <FieldName extends string>(
  settings: TemplateVariableExtensionSettings<FieldName>,
  uiSettings: TemplateVariableUISettings<NoInfer<FieldName>>,
): Extension => {
  return {
    createAdapter: () => TemplateVariableFactory(settings),
    components: {
      toolbarButtons: {
        [toolbarButtonsName.templateVariable]: TemplateVariableToolbarButton,
      },
      floatingComponents: [TemplateVariableCaretMenu],
      statusBarComponents: [],
    },
    uiOptions: {
      templateVariable: uiSettings,
    },
  };
};
