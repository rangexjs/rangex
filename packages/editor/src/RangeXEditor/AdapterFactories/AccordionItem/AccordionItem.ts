import { type AccordionItemSettings, createAccordionItemAdapter } from "#adapters/AccordionItem";
import { configureAccordionItem } from "#features";

import type { AdapterFactoryFn } from "../_Utilities";

export const AccordionItem: AdapterFactoryFn<AccordionItemSettings> = (settings) => {
  return (options, { editor }) => {
    const adapter = createAccordionItemAdapter(settings, options);

    editor.accordionItem = adapter.publicPort;

    return {
      configure({ editorAPI }) {
        const cleanup = configureAccordionItem({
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
