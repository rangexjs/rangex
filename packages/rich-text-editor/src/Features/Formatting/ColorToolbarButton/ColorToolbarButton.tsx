import { Color, ReadOnly } from "@rangex/solid";
import { createMemo } from "solid-js";

import { useEditorContext } from "#context";

import { ToolbarColorPicker } from "../_Utilities";

/**
 * Note: Gradient-colors are not supported yet.
 */
export const ColorToolbarButton = () => {
  const editor = useEditorContext();
  const { formatting, readOnly } = editor;

  if (!formatting) {
    throw new Error("Formatting can't be undefined.");
  }

  const $color = Color(formatting);
  const $readOnly = ReadOnly(readOnly);

  const disabled = createMemo(() => $color.disabled() || !!$readOnly?.enabled());

  return (
    <ToolbarColorPicker
      label="Text color"
      iconName="Palette"
      values={$color.values()}
      disabled={disabled()}
      defaultColors={{ light: "black", dark: "white" }}
      applyColor={(color) => formatting.color.set(color)}
    />
  );
};
