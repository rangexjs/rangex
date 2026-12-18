import { createLineHandlerAdapter, type LineHandlerSettings } from "#adapters/LineHandler";
import { configureLineHandler } from "#features";

import type { AdapterFactoryFn } from "../_Utilities";

export const LineHandler: AdapterFactoryFn<LineHandlerSettings> = (settings) => {
  return (options, { editor }) => {
    const adapter = createLineHandlerAdapter(settings, options);

    editor.lineHandler = adapter.publicPort;

    return {
      configure({ editorAPI }) {
        const cleanup = configureLineHandler({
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
