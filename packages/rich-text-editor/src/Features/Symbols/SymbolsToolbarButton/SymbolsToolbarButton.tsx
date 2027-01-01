import { ReadOnly } from "@rangex/solid";
import { createMemo, createSignal, createUniqueId, For } from "solid-js";

import { useEditorContext } from "#context";
import { Icon } from "#ui";
import { openPopoverOnArrowDown, returnFocusToInvoker } from "#utilities";

import { ToolbarButton } from "../../_Utilities";

const columnCount = 8;

const arrowKeySteps: Record<string, number> = {
  ArrowUp: -columnCount,
  ArrowDown: columnCount,
  ArrowLeft: -1,
  ArrowRight: 1,
};

export const SymbolsToolbarButton = () => {
  const editor = useEditorContext();
  const { symbols, readOnly } = editor;

  if (!symbols) {
    throw new Error("Symbols can't be undefined.");
  }

  const $readOnly = ReadOnly(readOnly);

  const [checked, setChecked] = createSignal(false);

  const popoverId = createUniqueId();

  let button: HTMLButtonElement | undefined;
  let popover: HTMLDivElement | undefined;

  const onToggle = (event: ToggleEvent) => {
    setChecked(event.newState === "open");
  };

  const onSymbolClick = (data: string) => {
    symbols.insert(data);
  };

  const onSymbolKeyDown = (event: KeyboardEvent, index: number) => {
    const { key } = event;

    if (!popover) {
      throw new Error("Popover can't be undefined.");
    }

    if (key === "Tab") {
      event.preventDefault();
      return;
    }

    if (key === "Backspace") {
      event.preventDefault();
      // Closing returns the focus to the button, so an open sub-toolbar would handle this press too
      event.stopPropagation();

      popover.hidePopover();
      return;
    }

    const step = arrowKeySteps[key];

    if (!step) {
      return;
    }

    event.preventDefault();

    const nextIndex = index + step;

    if (nextIndex < 0) {
      return;
    }

    const symbolButtons = [...popover.querySelectorAll("button")];

    symbolButtons.at(nextIndex)?.focus({ focusVisible: true });
  };

  const disabled = createMemo(() => !!$readOnly?.enabled());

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
        <Icon name="Smiley" title="Symbols" class="size-4" />
      </ToolbarButton>
      <div
        ref={popover}
        id={popoverId}
        popover="auto"
        onBeforeToggle={(event) => returnFocusToInvoker({ event, invoker: button })}
        onToggle={onToggle}
        class="mt-1 max-h-52 scrollbar-thin rounded-md border border-neutral-100 bg-white p-1 shadow-md [position-area:bottom_center] dark:border-neutral-700 dark:bg-neutral-900"
      >
        <div>
          <div
            class="inline-grid gap-1"
            style={{ "grid-template-columns": `repeat(${columnCount}, min-content)` }}
          >
            <For each={symbols.items}>
              {(item, index) => (
                <button
                  type="button"
                  autofocus={index() === 0}
                  class="cursor-pointer rounded-xs border border-transparent text-lg transition-colors hover:bg-neutral-100 active:border-neutral-200 active:bg-neutral-100 dark:hover:bg-neutral-800 dark:active:border-neutral-700 dark:active:bg-neutral-800"
                  popovertarget={popoverId}
                  popovertargetaction="hide"
                  onClick={() => onSymbolClick(item)}
                  onKeyDown={(event) => onSymbolKeyDown(event, index())}
                >
                  {item}
                </button>
              )}
            </For>
          </div>
        </div>
      </div>
    </span>
  );
};
