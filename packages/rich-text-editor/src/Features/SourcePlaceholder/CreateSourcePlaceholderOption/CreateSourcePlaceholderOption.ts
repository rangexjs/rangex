import { SourcePlaceholder } from "@rangex/solid";
import { createMemo } from "solid-js";

import { useEditorContext } from "#context";

import { type ComponentDropdownOption, lineLabels } from "../../_Utilities";

/*
 * Creates the SourcePlaceholder option of the toolbar's component dropdown.
 */
export const createSourcePlaceholderOption = () => {
  const editor = useEditorContext();
  const { sourcePlaceholder } = editor;

  if (!sourcePlaceholder) {
    throw new Error("SourcePlaceholder can't be undefined.");
  }

  const $sourcePlaceholder = SourcePlaceholder(sourcePlaceholder);

  const disabled = createMemo(() => !$sourcePlaceholder.canInsert());

  const option = createMemo<ComponentDropdownOption>(() => ({
    icon: "FileArrowUp",
    text: lineLabels["source-placeholder"],
    checked: false,
    disabled: disabled(),
    onClick: () => {
      sourcePlaceholder.insert();
    },
  }));

  return option;
};
