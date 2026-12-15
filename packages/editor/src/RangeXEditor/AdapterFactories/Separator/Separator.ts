import { createSeparatorAdapter, type SeparatorSettings } from "#adapters/Separator";
import { configureSeparator } from "#features";

import type { AdapterFactoryFn } from "../_Utilities";

export const Separator: AdapterFactoryFn<SeparatorSettings> = (settings) => {
  return (options, { editor }) => {
    const adapter = createSeparatorAdapter(settings, options);

    editor.separator = adapter.publicPort;

    return {
      configure({ editorAPI }) {
        const cleanup = configureSeparator({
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
