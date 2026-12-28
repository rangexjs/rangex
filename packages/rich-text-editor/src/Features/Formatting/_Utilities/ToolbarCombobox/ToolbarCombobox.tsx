import {
  createEffect,
  createMemo,
  createSignal,
  createUniqueId,
  flush,
  For,
  untrack,
} from "solid-js";

import { createTextFieldController, Icon, InputTextField, TextFieldWrapper } from "#ui";
import { hidePopoverIfOpen } from "#utilities";

import { onFieldOutsidePointerDown } from "../OnFieldOutsidePointerDown";

export interface ComboboxOption {
  label: string;
  isChecked: () => boolean;
  apply: () => void;
}

interface ToolbarComboboxProps {
  label: string;
  listLabel: string;
  placeholder: string;
  listClass?: string;
  value: string;
  disabled: boolean;
  options: ComboboxOption[];
  applyText: (text: string) => void;
  filterOptions?: (query: string) => ComboboxOption[];
}

const anchorName = "--toolbar-combobox-anchor";

/*
 * A text field with a list of values. With `filterOptions`, typing opens the list and shows only the matching options.
 */
export const ToolbarCombobox = (props: ToolbarComboboxProps) => {
  const [textHandle, textControls] = createTextFieldController<HTMLInputElement>({
    defaultValue: untrack(() => props.value),
  });

  const popoverId = createUniqueId();

  createEffect(
    () => props.value,
    (value) => {
      textHandle.setValue(value);
    },
  );

  const [query, setQuery] = createSignal("");

  const options = createMemo(() => {
    if (!query() || !props.filterOptions) {
      return props.options;
    }

    const matchingOptions = props.filterOptions(query());

    return matchingOptions;
  });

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
    const checkedIndex = options().findIndex((option) => option.isChecked());

    const nextIndex = index === null ? checkedIndex : index + step;
    const lastIndex = options().length - 1;
    const validIndex = Math.min(Math.max(nextIndex, 0), lastIndex);

    setHighlightedIndex(validIndex);
    scrollToOption(validIndex);
  };

  const applyOption = (option: ComboboxOption) => {
    option.apply();

    popover?.hidePopover();
  };

  const applyChangedText = () => {
    const text = textHandle.value();

    if (!text || text === props.value) {
      return;
    }

    props.applyText(text);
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
      applyChangedText();

      // Applying the value moves the focus to the editor's content
      currentTarget.focus();
      return;
    }

    if (key === "Enter") {
      const index = highlightedIndex();
      const highlightedOption = index === null ? undefined : options().at(index);

      if (highlightedOption === undefined) {
        props.applyText(textHandle.value());
      } else {
        applyOption(highlightedOption);
      }

      // Applying the value moves the focus to the editor's content
      currentTarget.focus();
    }
  };

  const handleInput = ({ currentTarget }: InputEvent) => {
    if (!(currentTarget instanceof HTMLInputElement)) {
      throw new Error("CurrentTarget's type is invalid.");
    }

    if (!popover) {
      throw new Error("Popover can't be undefined.");
    }

    // Enter applies the typed text then, not the highlighted option
    if (!props.filterOptions) {
      setHighlightedIndex(null);
      return;
    }

    const nextQuery = currentTarget.value.trim();
    const matchingOptions = props.filterOptions(nextQuery);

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
      callback: applyChangedText,
      signal: outsideController.signal,
    });
  };

  const handleBlur = () => {
    outsideController?.abort();

    if (popover) {
      hidePopoverIfOpen(popover);
    }

    textHandle.setValue(props.value);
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
      scrollToOption(options().findIndex((option) => option.isChecked()));
    }
  };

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
              disabled={props.disabled}
              // Leaves the focus where it is, so the list can be used without the virtual keyboard
              onPointerDown={(event) => event.preventDefault()}
            >
              <Icon
                name="CaretDown"
                title={`Show ${props.listLabel.toLowerCase()}`}
                class="size-2"
              />
            </button>
          </span>
        }
      >
        <InputTextField
          type="text"
          role="combobox"
          class="max-w-12"
          aria-label={props.label}
          aria-autocomplete={props.filterOptions ? "list" : "none"}
          aria-expanded={`${isListOpen()}`}
          aria-controls={popoverId}
          aria-activedescendant={highlightedOptionId()}
          autocomplete="off"
          placeholder={props.placeholder}
          disabled={props.disabled}
          onKeyDown={handleKeydown}
          onInput={handleInput}
          onFocus={handleFocus}
          onBlur={handleBlur}
          spellcheck={false}
          {...textControls}
        />
      </TextFieldWrapper>

      <div
        ref={popover}
        id={popoverId}
        popover="auto"
        role="listbox"
        tabindex="-1"
        aria-label={props.listLabel}
        class={[
          "absolute mt-1 max-h-[min(100%,360px)] scroll-p-1 scrollbar-thin space-y-0.5 rounded-md border border-neutral-200 bg-white p-1 shadow-sm [position-area:bottom_center] dark:border-neutral-700 dark:bg-neutral-900",
          props.listClass,
        ]}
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
              aria-selected={`${option.isChecked()}`}
              class={[
                "btn-neutral-ghost flex items-center justify-between gap-2 rounded-xs px-2 py-1 text-xs font-semibold whitespace-nowrap focus-ring",
                { "outline-2": highlightedIndex() === index() },
              ]}
              data-checked={`${option.isChecked()}`}
              onClick={() => applyOption(option)}
            >
              <span>{option.label}</span>
              <Icon name="Check" class={["size-3 shrink-0", { invisible: !option.isChecked() }]} />
            </div>
          )}
        </For>
      </div>
    </span>
  );
};
