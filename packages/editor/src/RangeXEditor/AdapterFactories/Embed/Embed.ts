import { createEmbedAdapter, type EmbedSettings } from "#adapters/Embed";
import { configureEmbed } from "#features";

import type { AdapterFactoryFn } from "../_Utilities";

export const Embed: AdapterFactoryFn<EmbedSettings> = (settings) => {
  return (options, { editor }) => {
    const adapter = createEmbedAdapter(settings, options);

    editor.embed = adapter.publicPort;

    return {
      configure({ editorAPI }) {
        const cleanup = configureEmbed({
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
