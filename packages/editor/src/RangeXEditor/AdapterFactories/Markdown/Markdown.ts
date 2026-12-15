import { createMarkdownAdapter, type MarkdownSettings } from "#adapters/Markdown";
import { configureMarkdown } from "#features";

import type { AdapterFactoryFn } from "../_Utilities";

export const Markdown: AdapterFactoryFn<MarkdownSettings> = (settings) => {
  return (options, { editor }) => {
    const adapter = createMarkdownAdapter(settings, options);

    editor.markdown = adapter.publicPort;

    return {
      configure({ editorAPI }) {
        const cleanup = configureMarkdown({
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
