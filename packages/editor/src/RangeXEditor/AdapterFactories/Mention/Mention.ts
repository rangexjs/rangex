import { createMentionAdapter, type MentionSettings } from "#adapters/Mention";
import { configureMention } from "#features";

import type { AdapterFactoryFn } from "../_Utilities";

export const Mention: AdapterFactoryFn<MentionSettings> = (settings) => {
  return (options, { editor }) => {
    const adapter = createMentionAdapter(settings, options);

    editor.mention = adapter.publicPort;

    return {
      configure({ editorAPI }) {
        const cleanup = configureMention({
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
