import { AccordionItem, ReadOnly, Separator } from "@rangex/solid";
import { createMemo, createSignal, createUniqueId } from "solid-js";

import { useEditorContext } from "#context";
import { Icon } from "#ui";

import { accordionItemAttrs } from "../AccordionItemAttrs";
import { lineLabels } from "../LineLabels";
import { ToolbarButton } from "../ToolbarButton";
import { ToolbarDropdown, type ToolbarDropdownList } from "../ToolbarDropdown";

export const CustomComponentToolbarButton = () => {
  const editor = useEditorContext();
  const { accordionItem, separator, readOnly } = editor;
  const $accordionItem = AccordionItem(accordionItem);
  const $separator = Separator(separator);
  const $readOnly = ReadOnly(readOnly);

  const [checked, setChecked] = createSignal(false);

  const disabled = createMemo(
    () =>
      !(
        $accordionItem?.selectionActive() ||
        $accordionItem?.canInsert() ||
        $separator?.canInsert()
      ) || !!$readOnly?.enabled(),
  );

  const popoverId = createUniqueId();

  const onPopoverToggle = (event: ToggleEvent) => {
    const { newState } = event;

    setChecked(newState === "open");
  };

  const list = createMemo<ToolbarDropdownList>(() => {
    const items: ToolbarDropdownList = [];

    if (accordionItem && $accordionItem) {
      const disabled = !($accordionItem.selectionActive() || $accordionItem.canInsert());

      items.push({
        icon: "CaretCircleRight",
        text: lineLabels["accordion-item"],
        checked: $accordionItem.selectionActive(),
        button: {
          disabled,
          onClick: () => {
            if ($accordionItem.selectionActive()) {
              accordionItem.unwrap();
              return;
            }

            accordionItem.insert({ attrs: accordionItemAttrs });
          },
        },
      });
    }

    if (separator && $separator) {
      const disabled = !$separator.canInsert();

      items.push({
        icon: "Separator",
        text: lineLabels.separator,
        button: {
          disabled,
          onClick: () => {
            separator.insert();
          },
        },
      });
    }

    return items;
  });

  return (
    <span>
      <ToolbarButton
        checked={checked()}
        disabled={disabled()}
        commandfor={popoverId}
        command="toggle-popover"
        hasChevron={true}
      >
        <Icon name="SquaresFour" title="Insert component" class="size-4" />
      </ToolbarButton>

      <ToolbarDropdown
        id={popoverId}
        list={list()}
        class="[position-area:bottom_center]"
        onToggle={onPopoverToggle}
      />
    </span>
  );
};
