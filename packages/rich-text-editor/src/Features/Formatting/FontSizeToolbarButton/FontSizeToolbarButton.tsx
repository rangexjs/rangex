import type { FontSizeValue } from "@rangex/editor/formatting";
import { FontSize, ReadOnly } from "@rangex/solid";
import { createMemo } from "solid-js";

import { useEditorContext } from "#context";
import { isDeepEqual } from "#utilities";

import { type ComboboxOption, ToolbarCombobox } from "../_Utilities";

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

  const defaultOption: ComboboxOption = {
    label: "Default",
    isChecked: () => $fontSize.hasUnset(),
    apply: () => formatting.fontSize.set(null),
  };

  const createOption = (fontSize: FontSizeValue): ComboboxOption => ({
    label: `${fontSize.value}`,
    isChecked: () => {
      const activeValues = [...$fontSize.values()];

      return activeValues.some(
        ({ type, value }) => type === fontSize.type && value === fontSize.value,
      );
    },
    apply: () => formatting.fontSize.set(fontSize),
  });

  const options = createMemo(() => [
    defaultOption,
    ...sortedFontSizes().map((fontSize) => createOption(fontSize)),
  ]);

  const applyText = (text: string) => {
    if (!text) {
      formatting.fontSize.set(null);
      return;
    }

    if (/[^\d]/.test(text)) {
      return;
    }

    formatting.fontSize.set({ type: "px", value: +text });
  };

  const disabled = createMemo(() => $fontSize.disabled() || !!$readOnly?.enabled());

  return (
    <ToolbarCombobox
      label="Font size"
      listLabel="Font sizes"
      placeholder="Size"
      value={activeInputValue()}
      disabled={disabled()}
      options={options()}
      applyText={applyText}
    />
  );
};
