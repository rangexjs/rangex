import {
  createTemplateVariableAdapter,
  type TemplateVariableSettings,
} from "#adapters/TemplateVariable";
import { configureTemplateVariable } from "#features";

import type { AdapterFactoryFn } from "../_Utilities";

export const TemplateVariable: AdapterFactoryFn<TemplateVariableSettings<string>> = (settings) => {
  return (options, { editor }) => {
    const adapter = createTemplateVariableAdapter(settings, options);

    editor.templateVariable = adapter.publicPort;

    return {
      configure({ editorAPI }) {
        const cleanup = configureTemplateVariable({
          componentsStore: options.componentsStore,
          editorStore: options.editorStore,
          configPort: adapter.configPort,
          editorAPI,
        });

        return () => {
          cleanup();
        };
      },
    };
  };
};
