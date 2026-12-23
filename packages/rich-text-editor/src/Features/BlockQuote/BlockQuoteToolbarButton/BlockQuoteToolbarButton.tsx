import { BlockQuote, ReadOnly } from "@rangex/solid";
import { createMemo } from "solid-js";

import { useEditorContext } from "#context";
import { Icon } from "#ui";

import { lineLabels, ToolbarButton } from "../../_Utilities";

export const BlockQuoteToolbarButton = () => {
  const editor = useEditorContext();
  const { blockQuote, readOnly } = editor;

  if (!blockQuote) {
    throw new Error("BlockQuote can't be undefined.");
  }

  const $blockQuote = BlockQuote(blockQuote);
  const $readOnly = ReadOnly(readOnly);

  const disabled = createMemo(
    () => !($blockQuote.selectionActive() || $blockQuote.canWrap()) || !!$readOnly?.enabled(),
  );

  const onClick = () => {
    if ($blockQuote.selectionActive()) {
      blockQuote.unwrap();
      return;
    }

    blockQuote.wrap();
  };

  return (
    <span>
      <ToolbarButton
        checked={$blockQuote.selectionActive()}
        disabled={disabled()}
        onClick={onClick}
        aria-pressed={`${$blockQuote.selectionActive()}`}
      >
        <Icon name="BlockQuote" title={lineLabels["block-quote"]} class="size-4" />
      </ToolbarButton>
    </span>
  );
};
