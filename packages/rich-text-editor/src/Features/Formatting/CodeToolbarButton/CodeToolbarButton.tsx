import { Code, ReadOnly } from "@rangex/solid";
import { createMemo } from "solid-js";

import { useEditorContext } from "#context";
import { Icon } from "#ui";
import { returnFocusAfterKeyboardClick } from "#utilities";

import { ToolbarButton } from "../../_Utilities";

export const CodeToolbarButton = () => {
  const editor = useEditorContext();
  const { formatting, readOnly } = editor;

  if (!formatting) {
    throw new Error("Formatting can't be undefined.");
  }

  const $code = Code(formatting);
  const $readOnly = ReadOnly(readOnly);

  const disabled = createMemo(() => $code.disabled() || !!$readOnly?.enabled());

  const onClick = (event: MouseEvent) => {
    formatting.code.toggle();

    returnFocusAfterKeyboardClick(event);
  };

  return (
    <span>
      <ToolbarButton
        checked={$code.checked()}
        disabled={disabled()}
        onClick={onClick}
        aria-pressed={$code.pressed()}
      >
        <Icon name="Code" title="Inline code" class="size-4" />
      </ToolbarButton>
    </span>
  );
};
