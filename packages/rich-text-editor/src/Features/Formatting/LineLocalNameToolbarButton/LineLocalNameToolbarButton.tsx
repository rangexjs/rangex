import { LineLocalName, ReadOnly } from "@rangex/solid";
import { createMemo, createSignal, createUniqueId } from "solid-js";

import { useEditorContext } from "#context";

import {
  lineFormats,
  lineLabels,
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

  const title = createMemo(() => {
    const localNames = $lineLocalName.values();

    if (localNames.size === 0) {
      return "None";
    }

    if (localNames.size > 1) {
      return "Mixed";
    }

    const [localName] = [...localNames];

    return lineLabels[localName];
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
        containerClass="text-sm font-semibold min-w-22.5"
      >
        {title()}
      </ToolbarButton>
      <ToolbarDropdown
        id={popoverId}
        list={list()}
        onToggle={onPopoverToggle}
        class="w-[anchor-size(width)] [position-area:span-right_bottom]"
      />
    </span>
  );
};
