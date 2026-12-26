import { Separator } from "@rangex/solid";
import { createMemo } from "solid-js";

import { useEditorContext } from "#context";

import { lineLabels, type ToolbarDropdownList } from "../../_Utilities";

/*
 * Creates the Separator option of the toolbar's component dropdown.
 */
export const createSeparatorOption = () => {
  const editor = useEditorContext();
  const { separator } = editor;

  if (!separator) {
    throw new Error("Separator can't be undefined.");
  }

  const $separator = Separator(separator);

  const disabled = createMemo(() => !$separator.canInsert());

  const option = createMemo<ToolbarDropdownList[number]>(() => ({
    icon: "Separator",
    text: lineLabels.separator,
    button: {
      disabled: disabled(),
      onClick: () => {
        separator.insert();
      },
    },
  }));

  return option;
};
