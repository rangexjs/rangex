import { createLinkAdapter, type LinkSettings } from "#adapters/Link";
import { configureLink } from "#features";

import type { AdapterFactoryFn } from "../_Utilities";

export const Link: AdapterFactoryFn<LinkSettings> = (settings) => {
  return (options, { editor }) => {
    const adapter = createLinkAdapter(settings, options);

    editor.link = adapter.publicPort;

    return {
      configure({ editorAPI }) {
        const cleanup = configureLink({
          adapterBus: options.adapterBus,
          componentsStore: options.componentsStore,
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
