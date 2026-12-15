import { createVideoAdapter, type VideoSettings } from "#adapters/Video";
import { configureVideo } from "#features";

import type { AdapterFactoryFn } from "../_Utilities";

export const Video: AdapterFactoryFn<VideoSettings> = (settings) => {
  return (options, { editor }) => {
    const adapter = createVideoAdapter(settings, options);

    editor.video = adapter.publicPort;

    return {
      configure({ editorAPI }) {
        const cleanup = configureVideo({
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
