import type { FontFamilyValue } from "@rangex/editor/formatting";
import { FontFamily, ReadOnly } from "@rangex/solid";
import {
  createEffect,
  createMemo,
  createSignal,
  createUniqueId,
  flush,
  For,
  untrack,
} from "solid-js";

import { type FontFamilyOption, useEditorContext, useUIOptionsContext } from "#context";
import { createTextFieldController, Icon, InputTextField, TextFieldWrapper } from "#ui";
import { hidePopoverIfOpen } from "#utilities";

import { onFieldOutsidePointerDown } from "../_Utilities";

interface GetMatchingOptionsParams {
  fontFamilyOptions: FontFamilyOption[];
  query: string;
}

/*
 * Finds the options by a part of their name, or by the start of their group, e.g. "mono". Names that start with the
 * query come first.
 */
const getMatchingOptions = ({ fontFamilyOptions, query }: GetMatchingOptionsParams) => {
  const lowerCaseQuery = query.toLowerCase();

  const startingOptions = fontFamilyOptions.filter(({ value }) =>
    value.toLowerCase().startsWith(lowerCaseQuery),
  );

  const otherOptions = fontFamilyOptions.filter((option) => {
    const { value, group } = option;

    const isMatching =
      value.toLowerCase().includes(lowerCaseQuery) ||
      group.toLowerCase().startsWith(lowerCaseQuery);

    return isMatching && !startingOptions.includes(option);
  });

  return [...startingOptions, ...otherOptions];
};

const getInputValueFromActiveValues = (
  fontFamily: Set<FontFamilyValue>,
  hasUnset: boolean,
): string => {
  if (fontFamily.size === 0) {
    return "";
  }

  if (fontFamily.size === 1 && !hasUnset) {
    const { value } = fontFamily.values().next();

    if (!value) {
      throw new Error("Value can't be undefined.");
    }

    return `${value}`;
  }

  return "Mixed";
};

export const FontFamilyToolbarButton = () => {
  const editor = useEditorContext();
  const { formatting, readOnly } = editor;
  const uiOptions = useUIOptionsContext();

  if (!formatting) {
    throw new Error("Formatting can't be undefined.");
  }

  const $fontFamily = FontFamily(formatting);
  const $readOnly = ReadOnly(readOnly);

  const fontFamilyOptions = uiOptions.formatting?.fontFamilyOptions;

  if (!fontFamilyOptions) {
    throw new Error("FontFamilyOptions can't be undefined.");
  }

  const fontFamilyValues = fontFamilyOptions.map((o) => o.value);

  const activeInputValue = createMemo(() =>
    getInputValueFromActiveValues($fontFamily.values(), $fontFamily.hasUnset()),
  );

  const [fontFamilyHandle, fontFamilyControls] = createTextFieldController<HTMLInputElement>({
    defaultValue: untrack(() => activeInputValue()),
  });

  const popoverId = createUniqueId();

  createEffect(
    () => activeInputValue(),
    (value) => {
      fontFamilyHandle.setValue(value);
    },
  );

  const [query, setQuery] = createSignal("");

  const options = createMemo<(FontFamilyOption | null)[]>(() => {
    if (!query()) {
      return [null, ...fontFamilyOptions];
    }

    const matchingOptions = getMatchingOptions({ fontFamilyOptions, query: query() });

    return matchingOptions;
  });

  const isOptionChecked = (option: FontFamilyOption | null) => {
    if (!option) {
      return $fontFamily.hasUnset();
    }

    return $fontFamily.values().has(option.value);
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

  const applyOption = (option: FontFamilyOption | null) => {
    formatting.fontFamily.set(option ? option.value : null);

    popover?.hidePopover();
  };

  const applyValue = () => {
    const value = fontFamilyHandle.value();

    if (!value) {
      formatting.fontFamily.set(null);
      return;
    }

    const normalizedValue = fontFamilyValues.find(
      (fontFamily) => fontFamily.toLowerCase() === value.toLowerCase(),
    );

    if (!normalizedValue) {
      return;
    }

    fontFamilyHandle.setValue(normalizedValue);
    formatting.fontFamily.set(normalizedValue);
  };

  const applyChangedValue = () => {
    const value = fontFamilyHandle.value();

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
      flush();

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

  // Filters the list by the typed text, and highlights the first match
  const handleInput = ({ currentTarget }: InputEvent) => {
    if (!(currentTarget instanceof HTMLInputElement)) {
      throw new Error("CurrentTarget's type is invalid.");
    }

    if (!popover) {
      throw new Error("Popover can't be undefined.");
    }

    const nextQuery = currentTarget.value.trim();
    const matchingOptions = getMatchingOptions({ fontFamilyOptions, query: nextQuery });

    if (!matchingOptions.length) {
      popover.hidePopover();
      return;
    }

    popover.showPopover();
    popover.scrollTop = 0;

    setQuery(nextQuery);
    setHighlightedIndex(nextQuery ? 0 : null);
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

    fontFamilyHandle.setValue(activeInputValue());
  };

  const onPopoverBeforeToggle = ({ newState }: ToggleEvent) => {
    if (newState === "open") {
      setQuery("");
      return;
    }

    setHighlightedIndex(null);
  };

  const onPopoverToggle = ({ newState }: ToggleEvent) => {
    const isOpen = newState === "open";

    setIsListOpen(isOpen);

    if (isOpen && highlightedIndex() === null) {
      scrollToOption(options().findIndex((option) => isOptionChecked(option)));
    }
  };

  const disabled = createMemo(() => $fontFamily.disabled() || !!$readOnly?.enabled());

  const anchorName = "--font-family-anchor";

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
              <Icon name="CaretDown" title="Show font families" class="size-2" />
            </button>
          </span>
        }
      >
        <InputTextField
          type="text"
          role="combobox"
          class="max-w-12"
          aria-label="Font family"
          aria-autocomplete="list"
          aria-expanded={`${isListOpen()}`}
          aria-controls={popoverId}
          aria-activedescendant={highlightedOptionId()}
          autocomplete="off"
          placeholder="Font"
          disabled={disabled()}
          onKeyDown={handleKeydown}
          onInput={handleInput}
          onFocus={handleFocus}
          onBlur={handleBlur}
          spellcheck={false}
          {...fontFamilyControls}
        />
      </TextFieldWrapper>

      <div
        ref={popover}
        id={popoverId}
        popover="auto"
        role="listbox"
        tabindex="-1"
        aria-label="Font families"
        class="absolute mt-1 max-h-[min(100%,360px)] min-w-48 scroll-p-1 scrollbar-thin space-y-0.5 rounded-md border border-neutral-200 bg-white p-1 shadow-sm [position-area:bottom_center] dark:border-neutral-700 dark:bg-neutral-900"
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
              <span>{option ? `${option.value} (${option.group})` : "Default"}</span>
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
