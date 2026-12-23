import { CodeBlock, ReadOnly } from "@rangex/solid";
import { createMemo } from "solid-js";

import { useEditorContext, useUIOptionsContext } from "#context";
import { Icon } from "#ui";

import { lineLabels, ToolbarButton } from "../../_Utilities";

export const CodeBlockToolbarButton = () => {
  const editor = useEditorContext();
  const uiOptions = useUIOptionsContext();

  const { codeBlock, readOnly } = editor;
  const codeBlockOptions = uiOptions.codeBlock;

  if (!codeBlock) {
    throw new Error("CodeBlock can't be undefined.");
  }

  if (!codeBlockOptions) {
    throw new Error("CodeBlockOptions can't be undefined.");
  }

  const { defaultLanguage, defaultTheme } = codeBlockOptions;

  const $codeBlock = CodeBlock(codeBlock);
  const $readOnly = ReadOnly(readOnly);

  const disabled = createMemo(
    () => !($codeBlock.selectionActive() || $codeBlock.canWrap()) || !!$readOnly?.enabled(),
  );

  const onClick = () => {
    if ($codeBlock.selectionActive()) {
      codeBlock.unwrap();
      return;
    }

    const language = defaultLanguage ?? null;
    const theme = defaultTheme ?? null;
    codeBlock.wrap({ language, theme });
  };

  return (
    <span>
      <ToolbarButton
        checked={$codeBlock.selectionActive()}
        disabled={disabled()}
        onClick={onClick}
        aria-pressed={`${$codeBlock.selectionActive()}`}
      >
        <Icon name="CodeBlock" title={lineLabels["code-block"]} class="size-4" />
      </ToolbarButton>
    </span>
  );
};
