import { CodeBlock } from "@rangex/solid";
import { createMemo } from "solid-js";

import { useEditorContext, useUIOptionsContext } from "#context";

import { type ComponentDropdownOption, lineLabels } from "../../_Utilities";

/*
 * Creates the CodeBlock option of the toolbar's component dropdown.
 */
export const createCodeBlockOption = () => {
  const editor = useEditorContext();
  const uiOptions = useUIOptionsContext();
  const { codeBlock } = editor;

  if (!codeBlock) {
    throw new Error("CodeBlock can't be undefined.");
  }

  const codeBlockOptions = uiOptions.codeBlock;

  if (!codeBlockOptions) {
    throw new Error("CodeBlockOptions can't be undefined.");
  }

  const { defaultLanguage, defaultTheme } = codeBlockOptions;

  const $codeBlock = CodeBlock(codeBlock);

  const disabled = createMemo(() => !($codeBlock.selectionActive() || $codeBlock.canWrap()));

  const option = createMemo<ComponentDropdownOption>(() => ({
    icon: "CodeBlock",
    text: lineLabels["code-block"],
    checked: $codeBlock.selectionActive(),
    disabled: disabled(),
    onClick: () => {
      if ($codeBlock.selectionActive()) {
        codeBlock.unwrap();
        return;
      }

      codeBlock.wrap({ language: defaultLanguage ?? null, theme: defaultTheme ?? null });
    },
  }));

  return option;
};
