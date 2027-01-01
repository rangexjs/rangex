import { List } from "@rangex/solid";
import { createMemo } from "solid-js";

import { useEditorContext } from "#context";

import type { ComponentDropdownOption } from "../../_Utilities";

/*
 * Creates the OrderedList option of the toolbar's component dropdown.
 */
export const createOrderedListOption = () => {
  const editor = useEditorContext();
  const { list } = editor;

  if (!list) {
    throw new Error("List can't be undefined.");
  }

  const $list = List(list);

  const disabled = createMemo(() => !($list.selectionActive() || $list.canWrap()));

  const option = createMemo<ComponentDropdownOption>(() => ({
    icon: "ListNumbers",
    text: "Numbered list",
    checked: $list.localName() === "ol",
    disabled: disabled(),
    onClick: () => {
      const localName = $list.localName();

      if (localName === "ol") {
        list.unwrap();
        return;
      }

      if (localName) {
        list.localName.set("ol");
        return;
      }

      list.wrap({ localName: "ol" });
    },
  }));

  return option;
};
