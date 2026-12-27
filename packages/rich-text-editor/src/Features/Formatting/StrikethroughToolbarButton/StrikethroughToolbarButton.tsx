import { ReadOnly, Strikethrough } from "@rangex/solid";
import { createMemo } from "solid-js";

import { useEditorContext } from "#context";
import { Icon } from "#ui";
import { returnFocusAfterKeyboardClick } from "#utilities";

import { ToolbarButton } from "../../_Utilities";

export const StrikethroughToolbarButton = () => {
  const editor = useEditorContext();
  const { formatting, readOnly } = editor;

  if (!formatting) {
    throw new Error("Formatting can't be undefined.");
  }

  const $strikethrough = Strikethrough(formatting);
  const $readOnly = ReadOnly(readOnly);

  const disabled = createMemo(() => $strikethrough.disabled() || !!$readOnly?.enabled());

  const onClick = (event: MouseEvent) => {
    formatting.strikethrough.toggle();

    returnFocusAfterKeyboardClick(event);
  };

  return (
    <span>
      <ToolbarButton
        checked={$strikethrough.checked()}
        disabled={disabled()}
        onClick={onClick}
        aria-pressed={$strikethrough.pressed()}
      >
        <Icon name="Strikethrough" title="Strikethrough" class="size-4" />
      </ToolbarButton>
    </span>
  );
};
