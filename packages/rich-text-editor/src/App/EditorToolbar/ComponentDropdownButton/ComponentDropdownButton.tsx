import { ReadOnly } from "@rangex/solid";
import { createMemo, createSignal, createUniqueId, For, untrack } from "solid-js";

import { useEditorContext } from "#context";
import { type ComponentDropdownOption, ToolbarButton } from "#features";
import type { ComponentDropdown } from "#toolbar";
import { Icon } from "#ui";
import { navigateOptions, openPopoverOnArrowDown, returnFocusToInvoker } from "#utilities";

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

  const autofocusedOption = createMemo(() => options.find((option) => !option().disabled));

  const modals = untrack(() => options.map((option) => option().modal)).filter((modal) => !!modal);

  const popoverId = createUniqueId();

  let button: HTMLButtonElement | undefined;
  let popover: HTMLDivElement | undefined;

  const onPopoverToggle = ({ newState }: ToggleEvent) => {
    setChecked(newState === "open");
  };

  const onOptionClick = (option: ComponentDropdownOption) => {
    // Moves the focus to the button first, so a closing modal returns it there
    popover?.hidePopover();

    option.onClick();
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
        onKeyDown={(event) => openPopoverOnArrowDown({ event, popover })}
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
        <ul class="space-y-0.5">
          <For each={options}>
            {(option) => (
              <li>
                <button
                  type="button"
                  autofocus={option === autofocusedOption()}
                  class="btn-neutral-ghost flex w-full items-center gap-2 rounded-xs px-2 py-1 text-xs font-semibold whitespace-nowrap"
                  data-checked={`${option().checked}`}
                  disabled={option().disabled}
                  onClick={() => onOptionClick(option())}
                  onKeyDown={(event) => navigateOptions({ event, popover })}
                >
                  <Icon name={option().icon} class="size-3 shrink-0" />
                  <span>{option().text}</span>
                </button>
              </li>
            )}
          </For>
        </ul>
      </div>

      <For each={modals}>{(Modal) => <Modal />}</For>
    </span>
  );
};
