import { CodeBlock as CodeBlockFactory, type CodeBlockSettings } from "@rangex/editor/code-block";

import { registerCodeBlockQuickActions } from "#features";

import type { Extension } from "../_Utilities";
import type { CodeBlockUISettings } from "./CodeBlock-types";

export const CodeBlock = (
  settings: CodeBlockSettings,
  uiSettings: CodeBlockUISettings = {},
): Extension => {
  return {
    createAdapter: () => CodeBlockFactory(settings),
    components: {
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
