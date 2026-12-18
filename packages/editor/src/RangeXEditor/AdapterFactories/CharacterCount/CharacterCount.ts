import { type CharacterCountSettings, createCharacterCountAdapter } from "#adapters/CharacterCount";
import { configureCharacterCount } from "#features";

import type { AdapterFactoryFn } from "../_Utilities";

export const CharacterCount: AdapterFactoryFn<CharacterCountSettings> = (settings) => {
  return (options, { editor }) => {
    const adapter = createCharacterCountAdapter(settings, options);

    editor.characterCount = adapter.publicPort;

    return {
      configure({ editorAPI }) {
        const cleanup = configureCharacterCount({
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
