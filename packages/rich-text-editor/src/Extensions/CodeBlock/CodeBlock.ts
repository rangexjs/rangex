import { CodeBlock as CodeBlockFactory } from "@rangex/editor/code-block";

import { toolbarButtonsName } from "#constants";
import { CodeBlockToolbarButton, registerCodeBlockQuickActions } from "#features";

import type { Extension } from "../_Utilities";
import type { CodeBlockExtensionSettings } from "./CodeBlock-types";

export const CodeBlock = (settings: CodeBlockExtensionSettings): Extension => {
  const { languages, themes, defaultLanguage, defaultTheme, ...adapterSettings } = settings;

  const options = { languages, themes, defaultLanguage, defaultTheme };

  return {
    createAdapter: () => CodeBlockFactory(adapterSettings),
    components: {
      toolbarButtons: {
        [toolbarButtonsName.codeBlock]: CodeBlockToolbarButton,
      },
      floatingComponents: [],
      statusBarComponents: [],
    },
    uiOptions: {
      codeBlock: options,
    },
    register: (editor) => {
      registerCodeBlockQuickActions({ editor, options });
    },
  };
};
