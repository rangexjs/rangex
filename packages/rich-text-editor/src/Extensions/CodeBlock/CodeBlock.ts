import { CodeBlock as CodeBlockFactory } from "@rangex/editor/code-block";

import { toolbarButtonsName } from "#constants";
import { CodeBlockToolbarButton, registerCodeBlockQuickActions } from "#features";

import type { Extension } from "../_Utilities";
import type { CodeBlockExtensionSettings, CodeBlockUISettings } from "./CodeBlock-types";

export const CodeBlock = (
  settings: CodeBlockExtensionSettings,
  uiSettings: CodeBlockUISettings = {},
): Extension => {
  return {
    createAdapter: () => CodeBlockFactory(settings),
    components: {
      toolbarButtons: {
        [toolbarButtonsName.codeBlock]: CodeBlockToolbarButton,
      },
      floatingComponents: [],
      statusBarComponents: [],
    },
    uiOptions: {
      codeBlock: uiSettings,
    },
    register: (editor) => {
      registerCodeBlockQuickActions({ editor, options: uiSettings });
    },
  };
};
