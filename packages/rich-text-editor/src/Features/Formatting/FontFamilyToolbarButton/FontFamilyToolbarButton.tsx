import type { FontFamilyValue } from "@rangex/editor/formatting";
import { FontFamily, ReadOnly } from "@rangex/solid";
import { createMemo } from "solid-js";

import { type FontFamilyOption, useEditorContext, useUIOptionsContext } from "#context";

import { type ComboboxOption, ToolbarCombobox } from "../_Utilities";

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

  const activeInputValue = createMemo(() =>
    getInputValueFromActiveValues($fontFamily.values(), $fontFamily.hasUnset()),
  );

  const defaultOption: ComboboxOption = {
    label: "Default",
    isChecked: () => $fontFamily.hasUnset(),
    apply: () => formatting.fontFamily.set(null),
  };

  const createOption = ({ value, group }: FontFamilyOption): ComboboxOption => ({
    label: `${value} (${group})`,
    isChecked: () => $fontFamily.values().has(value),
    apply: () => formatting.fontFamily.set(value),
  });

  const options = [defaultOption, ...fontFamilyOptions.map((option) => createOption(option))];

  const filterOptions = (query: string) => {
    const matchingOptions = getMatchingOptions({ fontFamilyOptions, query });

    return matchingOptions.map((option) => createOption(option));
  };

  const applyText = (text: string) => {
    if (!text) {
      formatting.fontFamily.set(null);
      return;
    }

    const matchingOption = fontFamilyOptions.find(
      ({ value }) => value.toLowerCase() === text.toLowerCase(),
    );

    if (!matchingOption) {
      return;
    }

    formatting.fontFamily.set(matchingOption.value);
  };

  const disabled = createMemo(() => $fontFamily.disabled() || !!$readOnly?.enabled());

  return (
    <ToolbarCombobox
      label="Font family"
      listLabel="Font families"
      placeholder="Font"
      listClass="min-w-48"
      value={activeInputValue()}
      disabled={disabled()}
      options={options}
      applyText={applyText}
      filterOptions={filterOptions}
    />
  );
};
