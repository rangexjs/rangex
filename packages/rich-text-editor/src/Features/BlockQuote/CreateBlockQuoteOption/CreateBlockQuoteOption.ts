import { BlockQuote } from "@rangex/solid";
import { createMemo } from "solid-js";

import { useEditorContext } from "#context";

import { type ComponentDropdownOption, lineLabels } from "../../_Utilities";

/*
 * Creates the BlockQuote option of the toolbar's component dropdown.
 */
export const createBlockQuoteOption = () => {
  const editor = useEditorContext();
  const { blockQuote } = editor;

  if (!blockQuote) {
    throw new Error("BlockQuote can't be undefined.");
  }

  const $blockQuote = BlockQuote(blockQuote);

  const disabled = createMemo(() => !($blockQuote.selectionActive() || $blockQuote.canWrap()));

  const option = createMemo<ComponentDropdownOption>(() => ({
    icon: "BlockQuote",
    text: lineLabels["block-quote"],
    checked: $blockQuote.selectionActive(),
    disabled: disabled(),
    onClick: () => {
      if ($blockQuote.selectionActive()) {
        blockQuote.unwrap();
        return;
      }

      blockQuote.wrap();
    },
  }));

  return option;
};
