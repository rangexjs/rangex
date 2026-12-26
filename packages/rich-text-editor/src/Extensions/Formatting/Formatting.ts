import {
  Formatting as FormattingFactory,
  type FormattingSettings,
} from "@rangex/editor/formatting";

import type { FontFamilyOption } from "#context";

import type { Extension } from "../_Utilities";
import type { FormattingUISettings } from "./Formatting-types";

// Generic CSS families and web-safe fonts — no loading required
const defaultFontFamilyOptions: FontFamilyOption[] = [
  { value: "system-ui", group: "sans-serif" },
  { value: "Arial", group: "sans-serif" },
  { value: "Helvetica", group: "sans-serif" },
  { value: "Verdana", group: "sans-serif" },
  { value: "Tahoma", group: "sans-serif" },
  { value: "Trebuchet MS", group: "sans-serif" },
  { value: "Georgia", group: "serif" },
  { value: "Times New Roman", group: "serif" },
  { value: "Courier New", group: "monospace" },
  { value: "monospace", group: "monospace" },
];

export const Formatting = (
  settings: FormattingSettings,
  uiSettings: FormattingUISettings = {},
): Extension => {
  const { fontFamilyOptions = defaultFontFamilyOptions } = uiSettings;

  return {
    createAdapter: () => FormattingFactory(settings),
    components: {
      floatingComponents: [],
      statusBarComponents: [],
    },
    uiOptions: {
      formatting: { fontFamilyOptions },
    },
  };
};
