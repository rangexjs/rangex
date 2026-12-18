import { type CodeBlockSettings, createCodeBlockAdapter } from "#adapters/CodeBlock";
import { configureCodeBlock } from "#features";

import type { AdapterFactoryFn } from "../_Utilities";

export const CodeBlock: AdapterFactoryFn<CodeBlockSettings> = (settings) => {
  return (options, { editor }) => {
    const adapter = createCodeBlockAdapter(settings, options);

    editor.codeBlock = adapter.publicPort;

    return {
      configure({ editorAPI }) {
        const cleanup = configureCodeBlock({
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
