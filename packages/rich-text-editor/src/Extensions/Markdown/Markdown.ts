import { Markdown as MarkdownFactory, type MarkdownSettings } from "@rangex/editor/markdown";

import type { Extension } from "../_Utilities";

export const Markdown = (settings: MarkdownSettings): Extension => {
  return {
    createAdapter: () => MarkdownFactory(settings),
    components: {
      toolbarButtons: {},
      floatingComponents: [],
      statusBarComponents: [],
    },
  };
};
