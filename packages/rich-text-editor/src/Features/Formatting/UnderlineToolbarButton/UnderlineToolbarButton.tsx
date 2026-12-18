import { ReadOnly, Underline } from "@rangex/solid";
import { createMemo } from "solid-js";

import { useEditorContext } from "#context";
import { Icon } from "#ui";

import { ToolbarButton } from "../../_Utilities";

export const UnderlineToolbarButton = () => {
  const editor = useEditorContext();
  const { formatting, readOnly } = editor;

  if (!formatting) {
    throw new Error("Formatting can't be undefined.");
  }

  const $underline = Underline(formatting);
  const $readOnly = ReadOnly(readOnly);

  const disabled = createMemo(() => $underline.disabled() || !!$readOnly?.enabled());

  const onClick = () => {
    formatting.underline.toggle();
  };

  return (
    <span>
      <ToolbarButton
        checked={$underline.checked()}
        disabled={disabled()}
        onClick={onClick}
        aria-pressed={$underline.pressed()}
      >
        <Icon name="Underline" title="Underline" class="size-4" />
      </ToolbarButton>
    </span>
  );
};
