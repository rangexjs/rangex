import { LineLocalName, ReadOnly } from "@rangex/solid";
import { createMemo, createSignal, createUniqueId, For } from "solid-js";

import { useEditorContext } from "#context";
import { Icon, type IconName } from "#ui";
import {
  navigateOptions,
  openPopoverOnArrowDown,
  returnFocusAfterKeyboardClick,
  returnFocusToInvoker,
} from "#utilities";

import { type LineFormat, lineFormats, lineIcons, ToolbarButton } from "../../_Utilities";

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

  // The document can contain a heading that isn't in the list, then the list opens on the first format
  const autofocusedFormat = createMemo(() => {
    const checkedFormat = lineFormats.find(({ localName }) =>
      $lineLocalName.values().has(localName),
    );

    return checkedFormat ?? lineFormats.at(0);
  });

  const disabled = createMemo(() => $lineLocalName.disabled() || !!$readOnly?.enabled());

  const popoverId = createUniqueId();

  let button: HTMLButtonElement | undefined;
  let popover: HTMLDivElement | undefined;

  const onPopoverToggle = ({ newState }: ToggleEvent) => {
    setChecked(newState === "open");
  };

  const applyFormat = (event: MouseEvent, format: LineFormat) => {
    formatting.lineLocalName.set(format.localName);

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
        <Icon name={toolbarIcon()} title="Text style" class="size-4" />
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
          <For each={lineFormats}>
            {(format) => (
              <li>
                <button
                  type="button"
                  autofocus={format === autofocusedFormat()}
                  class="btn-neutral-ghost flex w-full items-center gap-2 rounded-xs px-2 py-1 text-xs font-semibold whitespace-nowrap"
                  data-checked={`${$lineLocalName.values().has(format.localName)}`}
                  commandfor={popoverId}
                  command="hide-popover"
                  onClick={(event) => applyFormat(event, format)}
                  onKeyDown={(event) => navigateOptions({ event, popover })}
                >
                  <Icon name={format.icon} class="size-3 shrink-0" />
                  <span>{format.label}</span>
                </button>
              </li>
            )}
          </For>
        </ul>
      </div>
    </span>
  );
};
