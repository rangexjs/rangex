import { createImageAdapter, type ImageSettings } from "#adapters/Image";
import { configureImage } from "#features";

import type { AdapterFactoryFn } from "../_Utilities";

export const Image: AdapterFactoryFn<ImageSettings> = (settings) => {
  return (options, { editor }) => {
    const adapter = createImageAdapter(settings, options);

    editor.image = adapter.publicPort;

    return {
      configure({ editorAPI }) {
        const cleanup = configureImage({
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
