import { Emoji } from "@rangex/solid";
import { createMemo } from "solid-js";

import { useEditorContext } from "#context";

import {
  type CaretItemFn,
  CaretMenu,
  type CaretMenuItem,
  filterCaretMenuItems,
} from "../../_Utilities";

const MAX_RESULTS = 16;

export const EmojiCaretMenu = () => {
  const editor = useEditorContext();
  const { emoji } = editor;

  if (!emoji) {
    throw new Error("Emoji can't be undefined.");
  }

  const $emoji = Emoji(emoji);

  const filteredItems = createMemo(() =>
    filterCaretMenuItems({
      items: emoji.items,
      query: $emoji.caretMenu.query(),
      getKeys: (item) => [item.name],
      limit: MAX_RESULTS,
    }),
  );

  const items = () =>
    filteredItems().map((item): CaretMenuItem => {
      const render: CaretItemFn = ({ isActive }) => (
        <button
          type="button"
          class={[
            "flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-left active:bg-neutral-200 active:dark:bg-neutral-700",
            { "bg-neutral-100 dark:bg-neutral-800": isActive() },
          ]}
          onClick={() => emoji.select(item)}
        >
          <span class="shrink-0 text-lg leading-none">{item.emoji}</span>
          <span class="truncate text-sm text-neutral-600 dark:text-neutral-300">:{item.name}:</span>
        </button>
      );

      return { label: item.name, render };
    });

  const onSelect = (index: number) => {
    const item = filteredItems().at(index);

    if (!item) {
      return;
    }

    emoji.select(item);
  };

  return (
    <CaretMenu
      editor={editor}
      caretMenu={emoji.caretMenu}
      $caretMenu={$emoji.caretMenu}
      items={items}
      onSelect={onSelect}
      class="max-w-56 min-w-40"
    />
  );
};
