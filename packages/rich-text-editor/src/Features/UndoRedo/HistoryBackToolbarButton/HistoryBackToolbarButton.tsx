import { ReadOnly, UndoRedo } from "@rangex/solid";
import { createMemo } from "solid-js";

import { useEditorContext } from "#context";
import { Icon } from "#ui";
import { returnFocusAfterKeyboardClick } from "#utilities";

import { ToolbarButton } from "../../_Utilities";

export const HistoryBackToolbarButton = () => {
  const editor = useEditorContext();
  const { undoRedo, readOnly } = editor;

  if (!undoRedo) {
    throw new Error("UndoRedo can't be undefined.");
  }

  const $undoRedo = UndoRedo(undoRedo);
  const $readOnly = ReadOnly(readOnly);

  const disabled = createMemo(() => !$undoRedo.canStepBack() || !!$readOnly?.enabled());

  const onClick = (event: MouseEvent) => {
    undoRedo.stepBack();

    returnFocusAfterKeyboardClick(event);
  };

  return (
    <span>
      <ToolbarButton disabled={disabled()} onClick={onClick}>
        <Icon name="ArrowBendUpLeft" title="Undo" class="size-4" />
      </ToolbarButton>
    </span>
  );
};
