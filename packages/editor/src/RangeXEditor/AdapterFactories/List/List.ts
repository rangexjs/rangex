import { createListAdapter, type ListSettings } from "#adapters/List";
import { configureList } from "#features";

import type { AdapterFactoryFn } from "../_Utilities";

export const List: AdapterFactoryFn<ListSettings> = (settings) => {
  return (options, { editor }) => {
    const adapter = createListAdapter(settings, options);

    editor.list = adapter.publicPort;

    return {
      configure({ editorAPI }) {
        const cleanup = configureList({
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
