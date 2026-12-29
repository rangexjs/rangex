import type { TextAlignValue } from "@rangex/editor/formatting";
import { ReadOnly, TextAlign } from "@rangex/solid";
import { createMemo, createSignal, createUniqueId, For } from "solid-js";

import { useEditorContext } from "#context";
import { Icon, type IconName } from "#ui";
import {
  navigateOptions,
  openPopoverOnArrowDown,
  returnFocusAfterKeyboardClick,
  returnFocusToInvoker,
} from "#utilities";

import { ToolbarButton } from "../../_Utilities";

export const textAlignValues: TextAlignValue[] = ["start", "center", "end", "justify"];

const iconNameOptions: Record<TextAlignValue, IconName> = {
  start: "TextAlignLeft",
  center: "TextAlignCenter",
  end: "TextAlignRight",
  justify: "TextAlignJustify",
};

const labelOptions: Record<TextAlignValue, string> = {
  start: "Align left",
  center: "Align center",
  end: "Align right",
  justify: "Justify",
};

const getToolbarIconFromActiveValues = (activeValues: Set<TextAlignValue>): IconName => {
  if (activeValues.size === 0) {
    return iconNameOptions.start;
  }

  const { value } = activeValues.values().next();

  if (!value) {
    throw new Error("Value can't be undefined.");
  }

  return iconNameOptions[value];
};

export const TextAlignToolbarButton = () => {
  const editor = useEditorContext();
  const { formatting, readOnly } = editor;

  if (!formatting) {
    throw new Error("Formatting can't be undefined.");
  }

  const $textAlign = TextAlign(formatting);
  const $readOnly = ReadOnly(readOnly);

  const [checked, setChecked] = createSignal(false);

  const toolbarIcon = createMemo(() => getToolbarIconFromActiveValues($textAlign.values()));

  const popoverId = createUniqueId();

  let button: HTMLButtonElement | undefined;
  let popover: HTMLDivElement | undefined;

  const onPopoverToggle = (event: ToggleEvent) => {
    const { newState } = event;

    setChecked(newState === "open");
  };

  const isTextAlignChecked = (textAlignValue: TextAlignValue) =>
    $textAlign.values().has(textAlignValue) ||
    (textAlignValue === "start" && $textAlign.hasUnset());

  const autofocusedValue = createMemo(() =>
    textAlignValues.find((textAlignValue) => isTextAlignChecked(textAlignValue)),
  );

  // "start" is ContentLine.css's default, so it's stored as unset.
  const applyTextAlign = (event: MouseEvent, textAlignValue: TextAlignValue) => {
    formatting.textAlign.set(textAlignValue === "start" ? null : textAlignValue);

    returnFocusAfterKeyboardClick(event);
  };

  const disabled = createMemo(() => $textAlign.disabled() || !!$readOnly?.enabled());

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
        <Icon name={toolbarIcon()} title="Text align" class="size-4" />
      </ToolbarButton>

      <div
        ref={popover}
        id={popoverId}
        popover="auto"
        class="mt-1 rounded-md border border-neutral-200 bg-white p-1 shadow-md [position-area:center_bottom] dark:border-neutral-700 dark:bg-neutral-900"
        onBeforeToggle={(event) => returnFocusToInvoker({ event, invoker: button })}
        onToggle={onPopoverToggle}
      >
        <div class="flex gap-0.5">
          <For each={textAlignValues}>
            {(name) => (
              <button
                type="button"
                autofocus={name === autofocusedValue()}
                class="btn-neutral-ghost rounded-xs p-1.5"
                data-checked={`${isTextAlignChecked(name)}`}
                aria-pressed={`${isTextAlignChecked(name)}`}
                commandfor={popoverId}
                command="hide-popover"
                onClick={(event) => applyTextAlign(event, name)}
                onKeyDown={(event) =>
                  navigateOptions({ event, popover, orientation: "horizontal" })
                }
              >
                <Icon name={iconNameOptions[name]} title={labelOptions[name]} class="size-4" />
              </button>
            )}
          </For>
        </div>
      </div>
    </span>
  );
};
