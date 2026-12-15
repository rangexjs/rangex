import { createTableAdapter, type TableSettings } from "#adapters/Table";
import { configureTable } from "#features";

import type { AdapterFactoryFn } from "../_Utilities";

export const Table: AdapterFactoryFn<TableSettings> = (settings) => {
  return (options, { editor }) => {
    const adapter = createTableAdapter(settings, options);

    editor.table = adapter.publicPort;

    return {
      configure({ editorAPI }) {
        const cleanup = configureTable({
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
