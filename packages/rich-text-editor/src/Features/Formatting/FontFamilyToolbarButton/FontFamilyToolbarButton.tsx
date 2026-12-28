import type { FontFamilyValue } from "@rangex/editor/formatting";
import { FontFamily, ReadOnly } from "@rangex/solid";
import { createEffect, createMemo, createUniqueId, untrack } from "solid-js";

import { useEditorContext, useUIOptionsContext } from "#context";
import { createTextFieldController, Icon, InputTextField, TextFieldWrapper } from "#ui";

import { ToolbarDropdown, type ToolbarDropdownList } from "../../_Utilities";
import { onFieldOutsidePointerDown } from "../_Utilities";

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

  let container: HTMLSpanElement | undefined;
  let outsideController: AbortController | null = null;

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

    fontFamilyHandle.setValue(activeInputValue());
  };

  const list = createMemo<ToolbarDropdownList>(() => {
    const activeValues = $fontFamily.values();

    const getText = (value: FontFamilyValue) => {
      const option = fontFamilyOptions.find((o) => o.value === value);

      if (!option) {
        throw new Error("Option can't be undefined.");
      }

      return `${option.value} (${option.group})`;
    };

    const defaultItem: ToolbarDropdownList[number] = {
      checked: $fontFamily.hasUnset(),
      text: "Default",
      button: {
        onClick: () => formatting.fontFamily.set(null),
      },
    };

    const fontFamilyItems = fontFamilyValues.map<ToolbarDropdownList[number]>((fontFamilyItem) => {
      return {
        checked: activeValues.has(fontFamilyItem),
        text: getText(fontFamilyItem),
        button: {
          onClick: () => formatting.fontFamily.set(fontFamilyItem),
        },
      };
    });

    return [defaultItem, ...fontFamilyItems];
  });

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
              popovertarget={popoverId}
              popovertargetaction="toggle"
              class="absolute -top-1 -left-1 cursor-pointer rounded-xs p-1 transition-colors hover:bg-neutral-200 dark:hover:bg-neutral-700"
              disabled={disabled()}
            >
              <Icon name="CaretDown" title="Show font families" class="size-2" />
            </button>
          </span>
        }
      >
        <InputTextField
          type="text"
          class="max-w-12"
          aria-label="Font family"
          placeholder="Font"
          disabled={disabled()}
          onKeyDown={handleKeydown}
          onFocus={handleFocus}
          onBlur={handleBlur}
          spellcheck={false}
          {...fontFamilyControls}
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
