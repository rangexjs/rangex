import type { TextIndentValue } from "@rangex/editor/formatting";
import { Indentation, ReadOnly } from "@rangex/solid";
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

const defaultValues: Set<TextIndentValue> = new Set([
  { type: "px", value: 4 },
  { type: "px", value: 8 },
  { type: "px", value: 12 },
  { type: "px", value: 16 },
  { type: "px", value: 20 },
  { type: "px", value: 24 },
  { type: "px", value: 32 },
  { type: "px", value: 40 },
  { type: "px", value: 48 },
  { type: "px", value: 64 },
  { type: "px", value: 72 },
  { type: "px", value: 96 },
  { type: "px", value: 120 },
]);

export const IndentationToolbarButton = () => {
  const editor = useEditorContext();
  const { formatting, readOnly } = editor;

  if (!formatting) {
    throw new Error("Formatting can't be undefined.");
  }

  const $indentation = Indentation(formatting);
  const $readOnly = ReadOnly(readOnly);

  const [checked, setChecked] = createSignal(false);

  const sortedValues = createMemo(
    () => {
      const deduplicatedValues: TextIndentValue[] = [];

      const commonValues = [...defaultValues, ...$indentation.values()];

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

  const options = createMemo<(TextIndentValue | null)[]>(() => [null, ...sortedValues()]);

  const isOptionChecked = (option: TextIndentValue | null) => {
    if (!option) {
      return $indentation.hasUnset();
    }

    const activeValues = [...$indentation.values()];

    return activeValues.some(({ type, value }) => type === option.type && value === option.value);
  };

  const autofocusedOption = createMemo(() => options().find((option) => isOptionChecked(option)));

  const disabled = createMemo(() => $indentation.disabled() || !!$readOnly?.enabled());

  const popoverId = createUniqueId();

  let button: HTMLButtonElement | undefined;
  let popover: HTMLDivElement | undefined;

  const onPopoverToggle = ({ newState }: ToggleEvent) => {
    setChecked(newState === "open");
  };

  const applyOption = (event: MouseEvent, option: TextIndentValue | null) => {
    formatting.indentation.set(option);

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
        <Icon name="Indentation" title="Indentation" class="size-4" />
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
          <For each={options()}>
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
                  <span>{option ? option.value : "Default"}</span>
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
