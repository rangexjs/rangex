import { ReadOnly } from "@rangex/solid";
import { createMemo, createSignal, createUniqueId, untrack } from "solid-js";

import { useEditorContext } from "#context";
import { ToolbarButton, ToolbarDropdown } from "#features";
import type { ComponentDropdown } from "#toolbar";
import { Icon } from "#ui";

interface ComponentDropdownButtonProps {
  dropdown: ComponentDropdown;
}

export const ComponentDropdownButton = (props: ComponentDropdownButtonProps) => {
  const editor = useEditorContext();
  const { readOnly } = editor;
  const $readOnly = ReadOnly(readOnly);

  const [checked, setChecked] = createSignal(false);

  const options = untrack(() => props.dropdown.entries).map(({ createOption }) => createOption());

  const list = createMemo(() => options.map((option) => option()));

  const disabled = createMemo(
    () => list().every(({ button }) => button.disabled) || !!$readOnly?.enabled(),
  );

  const popoverId = createUniqueId();

  const onPopoverToggle = (event: ToggleEvent) => {
    const { newState } = event;

    setChecked(newState === "open");
  };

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
