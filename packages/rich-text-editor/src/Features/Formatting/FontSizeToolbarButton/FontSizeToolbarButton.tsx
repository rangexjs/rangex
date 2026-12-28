import type { FontSizeValue } from "@rangex/editor/formatting";
import { FontSize, ReadOnly } from "@rangex/solid";
import { createEffect, createMemo, createUniqueId, untrack } from "solid-js";

import { useEditorContext } from "#context";
import { createTextFieldController, Icon, InputTextField, TextFieldWrapper } from "#ui";
import { isDeepEqual } from "#utilities";

import { ToolbarDropdown, type ToolbarDropdownList } from "../../_Utilities";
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

  let container: HTMLSpanElement | undefined;
  let outsideController: AbortController | null = null;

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

    if (key === "Enter") {
      applyValue();
      return;
    }

    if (key === "Tab") {
      applyChangedValue();

      // Applying the value moves the focus to the editor's content
      currentTarget.focus();
    }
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

    fontSizeHandle.setValue(activeInputValue());
  };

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

  const list = createMemo<ToolbarDropdownList>(() => {
    const activeValues = $fontSize.values();

    const contains = (value: FontSizeValue) => {
      return !![...activeValues].find(
        (activeValue) => activeValue.type === value.type && activeValue.value === value.value,
      );
    };

    const defaultItem: ToolbarDropdownList[number] = {
      checked: $fontSize.hasUnset(),
      text: "Default",
      button: {
        onClick: () => formatting.fontSize.set(null),
        class: "justify-center",
      },
    };

    const fontSizeItems = sortedFontSizes().map<ToolbarDropdownList[number]>((fontSizeItem) => {
      return {
        checked: contains(fontSizeItem),
        text: `${fontSizeItem.value}`,
        button: {
          onClick: () => formatting.fontSize.set(fontSizeItem),
          class: "justify-center",
        },
      };
    });

    return [defaultItem, ...fontSizeItems];
  });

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
              popovertarget={popoverId}
              popovertargetaction="toggle"
              class="absolute -top-1 -left-1 cursor-pointer rounded-xs p-1 transition-colors hover:bg-neutral-200 dark:hover:bg-neutral-700"
              disabled={disabled()}
            >
              <Icon name="CaretDown" title="Show font sizes" class="size-2" />
            </button>
          </span>
        }
      >
        <InputTextField
          type="text"
          class="max-w-12"
          aria-label="Font size"
          placeholder="Size"
          disabled={disabled()}
          onKeyDown={handleKeydown}
          onFocus={handleFocus}
          onBlur={handleBlur}
          spellcheck={false}
          {...fontSizeControls}
        />
      </TextFieldWrapper>
      <ToolbarDropdown
        id={popoverId}
        list={list()}
        class="absolute [position-area:center_bottom]"
        style={{ "position-anchor": anchorName }}
      />
    </span>
  );
};
