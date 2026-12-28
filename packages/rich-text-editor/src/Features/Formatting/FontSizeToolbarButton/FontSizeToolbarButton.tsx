import type { FontSizeValue } from "@rangex/editor/formatting";
import { FontSize, ReadOnly } from "@rangex/solid";
import { createEffect, createMemo, createSignal, createUniqueId, For, untrack } from "solid-js";

import { useEditorContext } from "#context";
import { createTextFieldController, Icon, InputTextField, TextFieldWrapper } from "#ui";
import { hidePopoverIfOpen, isDeepEqual } from "#utilities";

import { onFieldOutsidePointerDown } from "../_Utilities";

const fontSizeValues: FontSizeValue[] = [
  { type: "px", value: 10 },
  { type: "px", value: 11 },
  { type: "px", value: 12 },
  { type: "px", value: 13 },
  { type: "px", value: 14 },
  { type: "px", value: 15 },
  { type: "px", value: 16 },
  { type: "px", value: 20 },
  { type: "px", value: 22 },
  { type: "px", value: 24 },
  { type: "px", value: 36 },
  { type: "px", value: 40 },
  { type: "px", value: 48 },
  { type: "px", value: 64 },
  { type: "px", value: 96 },
  { type: "px", value: 128 },
] as const;

const getInputValueFromActiveValues = (
  fontSizes: Set<FontSizeValue>,
  hasUnset: boolean,
): string => {
  if (fontSizes.size === 0) {
    return "";
  }

  if (fontSizes.size === 1 && !hasUnset) {
    const { value } = fontSizes.values().next();

    if (!value) {
      throw new Error("Value can't be undefined.");
    }

    return `${value.value}`;
  }

  return "Mixed";
};

export const FontSizeToolbarButton = () => {
  const editor = useEditorContext();
  const { formatting, readOnly } = editor;

  if (!formatting) {
    throw new Error("Formatting can't be undefined.");
  }

  const $fontSize = FontSize(formatting);
  const $readOnly = ReadOnly(readOnly);

  const activeInputValue = createMemo(() =>
    getInputValueFromActiveValues($fontSize.values(), $fontSize.hasUnset()),
  );

  const [fontSizeHandle, fontSizeControls] = createTextFieldController<HTMLInputElement>({
    defaultValue: untrack(() => activeInputValue()),
  });

  const popoverId = createUniqueId();

  createEffect(
    () => activeInputValue(),
    (value) => {
      fontSizeHandle.setValue(value);
    },
  );

  const sortedFontSizes = createMemo(
    () => {
      const deduplicatedValues: FontSizeValue[] = [];

      const commonValues = [...fontSizeValues, ...$fontSize.values()];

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

  const options = createMemo<(FontSizeValue | null)[]>(() => [null, ...sortedFontSizes()]);

  const isOptionChecked = (option: FontSizeValue | null) => {
    if (!option) {
      return $fontSize.hasUnset();
    }

    const activeValues = [...$fontSize.values()];

    return activeValues.some(({ type, value }) => type === option.type && value === option.value);
  };

  const [isListOpen, setIsListOpen] = createSignal(false);

  // The focus stays in the field, the highlight moves through the list
  const [highlightedIndex, setHighlightedIndex] = createSignal<number | null>(null);

  const getOptionId = (index: number) => `${popoverId}-${index}`;

  const highlightedOptionId = createMemo(() => {
    const index = highlightedIndex();

    return index === null ? undefined : getOptionId(index);
  });

  let container: HTMLSpanElement | undefined;
  let popover: HTMLDivElement | undefined;
  let outsideController: AbortController | null = null;

  const scrollToOption = (index: number) => {
    popover?.children[index]?.scrollIntoView({ block: "nearest" });
  };

  const highlightOption = (direction: "forward" | "backward") => {
    const step = { forward: 1, backward: -1 }[direction];
    const index = highlightedIndex();
    const checkedIndex = options().findIndex((option) => isOptionChecked(option));

    const nextIndex = index === null ? checkedIndex : index + step;
    const lastIndex = options().length - 1;
    const validIndex = Math.min(Math.max(nextIndex, 0), lastIndex);

    setHighlightedIndex(validIndex);
    scrollToOption(validIndex);
  };

  const applyOption = (option: FontSizeValue | null) => {
    formatting.fontSize.set(option);

    popover?.hidePopover();
  };

  const applyValue = () => {
    const value = fontSizeHandle.value();

    if (!value) {
      formatting.fontSize.set(null);
      return;
    }

    if (/[^\d]/.test(value)) {
      return;
    }

    formatting.fontSize.set({ type: "px", value: +value });
  };

  const applyChangedValue = () => {
    const value = fontSizeHandle.value();

    if (!value || value === activeInputValue()) {
      return;
    }

    applyValue();
  };

  const handleKeydown = (event: KeyboardEvent) => {
    const { key, currentTarget } = event;

    if (!(currentTarget instanceof HTMLInputElement)) {
      throw new Error("CurrentTarget's type is invalid.");
    }

    if (!popover) {
      throw new Error("Popover can't be undefined.");
    }

    const isOpen = popover.matches(":popover-open");

    if (key === "ArrowDown") {
      event.preventDefault();

      popover.showPopover();
      highlightOption("forward");
      return;
    }

    if (key === "ArrowUp" && isOpen) {
      event.preventDefault();

      highlightOption("backward");
      return;
    }

    if (key === "Escape" && isOpen) {
      event.preventDefault();
      // This press only closes the list, it doesn't leave the toolbar
      event.stopPropagation();

      popover.hidePopover();
      return;
    }

    if (key === "Tab" && isOpen) {
      event.preventDefault();
      // Otherwise the toolbar would move the focus to the next group
      event.stopPropagation();
      return;
    }

    if (key === "Tab") {
      applyChangedValue();

      // Applying the value moves the focus to the editor's content
      currentTarget.focus();
      return;
    }

    if (key === "Enter") {
      const index = highlightedIndex();
      const highlightedOption = index === null ? undefined : options().at(index);

      if (highlightedOption === undefined) {
        applyValue();
      } else {
        applyOption(highlightedOption);
      }

      // Applying the value moves the focus to the editor's content
      currentTarget.focus();
    }
  };

  // Enter applies the typed text then, not the highlighted option
  const handleInput = () => {
    setHighlightedIndex(null);
  };

  const handleFocus = () => {
    if (!container) {
      throw new Error("Container can't be undefined.");
    }

    outsideController = new AbortController();

    onFieldOutsidePointerDown({
      field: container,
      callback: applyChangedValue,
      signal: outsideController.signal,
    });
  };

  const handleBlur = () => {
    outsideController?.abort();

    if (popover) {
      hidePopoverIfOpen(popover);
    }

    fontSizeHandle.setValue(activeInputValue());
  };

  const onPopoverBeforeToggle = ({ newState }: ToggleEvent) => {
    if (newState === "closed") {
      setHighlightedIndex(null);
    }
  };

  const onPopoverToggle = ({ newState }: ToggleEvent) => {
    const isOpen = newState === "open";

    setIsListOpen(isOpen);

    if (isOpen && highlightedIndex() === null) {
      scrollToOption(options().findIndex((option) => isOptionChecked(option)));
    }
  };

  const disabled = createMemo(() => $fontSize.disabled() || !!$readOnly?.enabled());

  const anchorName = "--font-size-anchor";

  return (
    <span ref={container} style={{ "anchor-scope": anchorName }}>
      <TextFieldWrapper
        appearance="neutral-filled-underline"
        size="small"
        class="inline-block max-h-6.5 align-top"
        style={{ "anchor-name": anchorName }}
        postfix={
          <span class="relative inline-block size-2">
            <button
              type="button"
              tabindex="-1"
              commandfor={popoverId}
              command="toggle-popover"
              class="absolute -top-1 -left-1 cursor-pointer rounded-xs p-1 transition-colors hover:bg-neutral-200 dark:hover:bg-neutral-700"
              disabled={disabled()}
              // Leaves the focus where it is, so the list can be used without the virtual keyboard
              onPointerDown={(event) => event.preventDefault()}
            >
              <Icon name="CaretDown" title="Show font sizes" class="size-2" />
            </button>
          </span>
        }
      >
        <InputTextField
          type="text"
          role="combobox"
          class="max-w-12"
          aria-label="Font size"
          aria-expanded={`${isListOpen()}`}
          aria-controls={popoverId}
          aria-activedescendant={highlightedOptionId()}
          autocomplete="off"
          placeholder="Size"
          disabled={disabled()}
          onKeyDown={handleKeydown}
          onInput={handleInput}
          onFocus={handleFocus}
          onBlur={handleBlur}
          spellcheck={false}
          {...fontSizeControls}
        />
      </TextFieldWrapper>

      <div
        ref={popover}
        id={popoverId}
        popover="auto"
        role="listbox"
        tabindex="-1"
        aria-label="Font sizes"
        class="absolute mt-1 max-h-[min(100%,360px)] scroll-p-1 scrollbar-thin space-y-0.5 rounded-md border border-neutral-200 bg-white p-1 shadow-sm [position-area:bottom_center] dark:border-neutral-700 dark:bg-neutral-900"
        style={{ "position-anchor": anchorName }}
        onBeforeToggle={onPopoverBeforeToggle}
        onToggle={onPopoverToggle}
        // Leaves the focus in the field, otherwise its blur would close the list
        onPointerDown={(event) => event.preventDefault()}
      >
        <For each={options()}>
          {(option, index) => (
            <div
              id={getOptionId(index())}
              role="option"
              tabindex="-1"
              aria-selected={`${isOptionChecked(option)}`}
              class={[
                "btn-neutral-ghost flex items-center justify-between gap-2 rounded-xs px-2 py-1 text-xs font-semibold whitespace-nowrap focus-ring",
                { "outline-2": highlightedIndex() === index() },
              ]}
              data-checked={`${isOptionChecked(option)}`}
              onClick={() => applyOption(option)}
            >
              <span>{option ? option.value : "Default"}</span>
              <Icon
                name="Check"
                class={["size-3 shrink-0", { invisible: !isOptionChecked(option) }]}
              />
            </div>
          )}
        </For>
      </div>
    </span>
  );
};
