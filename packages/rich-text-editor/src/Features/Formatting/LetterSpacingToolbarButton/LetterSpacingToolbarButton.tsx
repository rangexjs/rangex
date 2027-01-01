import type { LetterSpacingValue } from "@rangex/editor/formatting";
import { LetterSpacing, ReadOnly } from "@rangex/solid";
import { createMemo, createSignal, createUniqueId, For } from "solid-js";

import { useEditorContext } from "#context";
import { Icon } from "#ui";
import {
  isDeepEqual,
  navigateOptions,
  openPopoverOnArrowDown,
  returnFocusAfterKeyboardClick,
  returnFocusToInvoker,
} from "#utilities";

import { ToolbarButton } from "../../_Utilities";

const defaultValues: Set<LetterSpacingValue> = new Set([
  { type: "px", value: -3 },
  { type: "px", value: -2 },
  { type: "px", value: -1.5 },
  { type: "px", value: -1 },
  { type: "px", value: -0.5 },
  { type: "px", value: 0 },
  { type: "px", value: 0.5 },
  { type: "px", value: 1 },
  { type: "px", value: 1.5 },
  { type: "px", value: 2 },
  { type: "px", value: 3 },
  { type: "px", value: 4 },
  { type: "px", value: 5 },
  { type: "px", value: 6 },
  { type: "px", value: 8 },
  { type: "px", value: 10 },
]);

export const LetterSpacingToolbarButton = () => {
  const editor = useEditorContext();
  const { formatting, readOnly } = editor;

  if (!formatting) {
    throw new Error("Formatting can't be undefined.");
  }

  const $letterSpacing = LetterSpacing(formatting);
  const $readOnly = ReadOnly(readOnly);

  const [checked, setChecked] = createSignal(false);

  const sortedValues = createMemo(
    () => {
      const deduplicatedValues: LetterSpacingValue[] = [];

      const commonValues = [...defaultValues, ...$letterSpacing.values()];

      for (const commonValue of commonValues) {
        const matchedValue = deduplicatedValues.find(
          (val) => val.type === commonValue.type && val.value === commonValue.value,
        );

        if (matchedValue) {
          continue;
        }

        deduplicatedValues.push(commonValue);
      }

      return deduplicatedValues.toSorted((a, b) => a.value - b.value);
    },
    { equals: isDeepEqual },
  );

  const isOptionChecked = (option: LetterSpacingValue) => {
    const activeValues = [...$letterSpacing.values()];

    return activeValues.some(({ type, value }) => type === option.type && value === option.value);
  };

  // Without a letter spacing nothing is checked, so the list opens on 0
  const autofocusedOption = createMemo(() => {
    const checkedOption = sortedValues().find((option) => isOptionChecked(option));
    const zeroOption = sortedValues().find((option) => option.value === 0);

    return checkedOption ?? zeroOption;
  });

  const disabled = createMemo(() => $letterSpacing.disabled() || !!$readOnly?.enabled());

  const popoverId = createUniqueId();

  let button: HTMLButtonElement | undefined;
  let popover: HTMLDivElement | undefined;

  const onPopoverToggle = ({ newState }: ToggleEvent) => {
    setChecked(newState === "open");
  };

  const applyOption = (event: MouseEvent, option: LetterSpacingValue) => {
    formatting.letterSpacing.set(option);

    returnFocusAfterKeyboardClick(event);
  };

  return (
    <span>
      <ToolbarButton
        ref={(el) => (button = el)}
        checked={checked()}
        disabled={disabled()}
        hasChevron={true}
        commandfor={popoverId}
        command="toggle-popover"
        onKeyDown={(event) => openPopoverOnArrowDown({ event, popover })}
      >
        <Icon name="LetterSpacing" title="Letter spacing" class="size-4" />
      </ToolbarButton>

      <div
        ref={popover}
        id={popoverId}
        popover="auto"
        class="mt-1 max-h-[min(100%,360px)] scrollbar-thin rounded-md border border-neutral-200 bg-white p-1 shadow-sm [position-area:bottom_center] dark:border-neutral-700 dark:bg-neutral-900"
        onBeforeToggle={(event) => returnFocusToInvoker({ event, invoker: button })}
        onToggle={onPopoverToggle}
      >
        <ul class="space-y-0.5">
          <For each={sortedValues()}>
            {(option) => (
              <li>
                <button
                  type="button"
                  autofocus={option === autofocusedOption()}
                  class="btn-neutral-ghost flex w-full items-center justify-between gap-2 rounded-xs px-2 py-1 text-xs font-semibold whitespace-nowrap"
                  data-checked={`${isOptionChecked(option)}`}
                  commandfor={popoverId}
                  command="hide-popover"
                  onClick={(event) => applyOption(event, option)}
                  onKeyDown={(event) => navigateOptions({ event, popover })}
                >
                  <span>{option.value}</span>
                  <Icon
                    name="Check"
                    class={["size-3 shrink-0", { invisible: !isOptionChecked(option) }]}
                  />
                </button>
              </li>
            )}
          </For>
        </ul>
      </div>
    </span>
  );
};
