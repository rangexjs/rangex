import type { ToolbarButtonsLayout } from "./ToolbarButtonsLayout";

export const defaultToolbarButtonsLayout: ToolbarButtonsLayout = [
  [
    ["history-back", "history-forward"],
    [
      "table",
      "unordered-list",
      "ordered-list",
      "checkbox-list",
      "code-block",
      "block-quote",
      "source-placeholder",
      "custom-component",
      "symbols",
      "link",
      "template-variable",
    ],
    ["find-replace", "read-only"],
  ],
  [
    ["line-local-name"],
    [
      "bold",
      "italic",
      "underline",
      "strikethrough",
      "color",
      "background-color",
      "letter-spacing",
      "font-size",
      "font-family",
      "subscript",
      "superscript",
      "code",
      "remove-format",
    ],
    ["text-align", "line-height", "indentation", "line-spacing"],
  ],
];
