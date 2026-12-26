import { AccordionItem } from "@rangex/solid";
import { createMemo } from "solid-js";

import { useEditorContext } from "#context";

import { accordionItemAttrs, lineLabels, type ToolbarDropdownList } from "../../_Utilities";

/*
 * Creates the AccordionItem option of the toolbar's component dropdown.
 */
export const createAccordionItemOption = () => {
  const editor = useEditorContext();
  const { accordionItem } = editor;

  if (!accordionItem) {
    throw new Error("AccordionItem can't be undefined.");
  }

  const $accordionItem = AccordionItem(accordionItem);

  const disabled = createMemo(
    () => !($accordionItem.selectionActive() || $accordionItem.canInsert()),
  );

  const option = createMemo<ToolbarDropdownList[number]>(() => ({
    icon: "CaretCircleRight",
    text: lineLabels["accordion-item"],
    checked: $accordionItem.selectionActive(),
    button: {
      disabled: disabled(),
      onClick: () => {
        if ($accordionItem.selectionActive()) {
          accordionItem.unwrap();
          return;
        }

        accordionItem.insert({ attrs: accordionItemAttrs });
      },
    },
  }));

  return option;
};
