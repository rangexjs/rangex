import { LineLocalName, ReadOnly } from "@rangex/solid";
import { createMemo, createSignal, createUniqueId } from "solid-js";

import { useEditorContext } from "#context";
import { Icon, type IconName } from "#ui";

import {
  lineFormats,
  lineIcons,
  ToolbarButton,
  ToolbarDropdown,
  type ToolbarDropdownList,
} from "../../_Utilities";

export const LineLocalNameToolbarButton = () => {
  const editor = useEditorContext();
  const { formatting, readOnly } = editor;

  if (!formatting) {
    throw new Error("Formatting can't be undefined.");
  }

  const $lineLocalName = LineLocalName(formatting);
  const $readOnly = ReadOnly(readOnly);

  const [checked, setChecked] = createSignal(false);

  const toolbarIcon = createMemo<IconName>(() => {
    const localNames = $lineLocalName.values();

    if (localNames.size !== 1) {
      return "TextH";
    }

    const [localName] = [...localNames];

    return lineIcons[localName];
  });

  const popoverId = createUniqueId();

  const onPopoverToggle = (event: ToggleEvent) => {
    const { newState } = event;

    setChecked(newState === "open");
  };

  const list = createMemo<ToolbarDropdownList>(() => {
    const activeValues = $lineLocalName.values();

    return lineFormats.map<ToolbarDropdownList[number]>(({ localName, label, icon }) => {
      return {
        icon,
        text: label,
        checked: activeValues.has(localName),
        button: {
          onClick: () => {
            formatting.lineLocalName.set(localName);
          },
        },
      };
    });
  });

  const disabled = createMemo(() => $lineLocalName.disabled() || !!$readOnly?.enabled());

  return (
    <span>
      <ToolbarButton
        checked={checked()}
        disabled={disabled()}
        hasChevron={true}
        commandfor={popoverId}
        command="toggle-popover"
      >
        <Icon name={toolbarIcon()} title="Text style" class="size-4" />
      </ToolbarButton>
      <ToolbarDropdown
        id={popoverId}
        list={list()}
        onToggle={onPopoverToggle}
        class="[position-area:center_bottom]"
      />
    </span>
  );
};
