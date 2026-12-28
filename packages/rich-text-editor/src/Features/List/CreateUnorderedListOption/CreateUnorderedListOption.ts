import { List } from "@rangex/solid";
import { createMemo } from "solid-js";

import { useEditorContext } from "#context";

import type { ComponentDropdownOption } from "../../_Utilities";

/*
 * Creates the UnorderedList option of the toolbar's component dropdown.
 */
export const createUnorderedListOption = () => {
  const editor = useEditorContext();
  const { list } = editor;

  if (!list) {
    throw new Error("List can't be undefined.");
  }

  const $list = List(list);

  const disabled = createMemo(() => !($list.selectionActive() || $list.canWrap()));

  const option = createMemo<ComponentDropdownOption>(() => ({
    icon: "ListBullets",
    text: "Bulleted list",
    checked: $list.localName() === "ul",
    disabled: disabled(),
    onClick: () => {
      const localName = $list.localName();

      if (localName === "ul") {
        list.unwrap();
        return;
      }

      if (localName) {
        list.localName.set("ul");
        return;
      }

      list.wrap({ localName: "ul" });
    },
  }));

  return option;
};
