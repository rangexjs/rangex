import { ReadOnly } from "@rangex/solid";
import { createMemo, createSignal, createUniqueId, For, untrack } from "solid-js";

import { useEditorContext } from "#context";
import { ToolbarButton } from "#features";
import type { ComponentDropdown } from "#toolbar";
import { Icon } from "#ui";
import { returnFocusToInvoker } from "#utilities";

interface ComponentDropdownButtonProps {
  dropdown: ComponentDropdown;
}

export const ComponentDropdownButton = (props: ComponentDropdownButtonProps) => {
  const editor = useEditorContext();
  const { readOnly } = editor;
  const $readOnly = ReadOnly(readOnly);

  const [checked, setChecked] = createSignal(false);

  const options = untrack(() => props.dropdown.entries).map(({ createOption }) => createOption());

  const disabled = createMemo(
    () => options.every((option) => option().disabled) || !!$readOnly?.enabled(),
  );

  const popoverId = createUniqueId();

  let button: HTMLButtonElement | undefined;
  let popover: HTMLDivElement | undefined;
  let list: HTMLUListElement | undefined;

  const onPopoverToggle = ({ newState }: ToggleEvent) => {
    setChecked(newState === "open");
  };

  const onButtonKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "ArrowDown") {
      return;
    }

    if (!button || !popover) {
      throw new Error("Button and popover can't be undefined.");
    }

    event.preventDefault();

    popover.showPopover({ source: button });
  };

  const onOptionKeyDown = (event: KeyboardEvent) => {
    const { key, currentTarget } = event;

    // The focus stays in the list until it's closed
    if (key === "Tab") {
      event.preventDefault();
      return;
    }

    if (key !== "ArrowUp" && key !== "ArrowDown") {
      return;
    }

    if (!list) {
      throw new Error("List can't be undefined.");
    }

    event.preventDefault();

    const enabledOptions = [...list.querySelectorAll<HTMLButtonElement>("button:enabled")];
    const focusedIndex = enabledOptions.findIndex((option) => option === currentTarget);

    const previousOption = enabledOptions.slice(0, focusedIndex).at(-1);
    const nextOption = enabledOptions.at(focusedIndex + 1);

    const option = {
      ArrowUp: previousOption,
      ArrowDown: nextOption,
    }[key];

    option?.focus({ focusVisible: true });
  };

  return (
    <span>
      <ToolbarButton
        ref={(el) => (button = el)}
        checked={checked()}
        disabled={disabled()}
        commandfor={popoverId}
        command="toggle-popover"
        hasChevron={true}
        onKeyDown={onButtonKeyDown}
      >
        <Icon name="SquaresFour" title="Insert component" class="size-4" />
      </ToolbarButton>

      <div
        ref={popover}
        id={popoverId}
        popover="auto"
        class="mt-1 rounded-md border border-neutral-200 bg-white p-1 shadow-sm [position-area:bottom_center] dark:border-neutral-700 dark:bg-neutral-900"
        onBeforeToggle={(event) => returnFocusToInvoker({ event, invoker: button })}
        onToggle={onPopoverToggle}
      >
        <ul ref={list} class="space-y-0.5">
          <For each={options}>
            {(option) => (
              <li>
                <button
                  type="button"
                  autofocus
                  class="btn-neutral-ghost flex w-full items-center gap-2 rounded-xs px-2 py-1 text-xs font-semibold whitespace-nowrap"
                  data-checked={`${option().checked}`}
                  disabled={option().disabled}
                  commandfor={popoverId}
                  command="hide-popover"
                  onClick={() => option().onClick()}
                  onKeyDown={onOptionKeyDown}
                >
                  <Icon name={option().icon} class="size-3 shrink-0" />
                  <span>{option().text}</span>
                </button>
              </li>
            )}
          </For>
        </ul>
      </div>
    </span>
  );
};
