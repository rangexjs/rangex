import { type BlockQuoteSettings, createBlockQuoteAdapter } from "#adapters/BlockQuote";
import { configureBlockQuote } from "#features";

import type { AdapterFactoryFn } from "../_Utilities";

export const BlockQuote: AdapterFactoryFn<BlockQuoteSettings> = (settings) => {
  return (options, { editor }) => {
    const adapter = createBlockQuoteAdapter(settings, options);

    editor.blockQuote = adapter.publicPort;

    return {
      configure({ editorAPI }) {
        const cleanup = configureBlockQuote({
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
