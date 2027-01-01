import { BackgroundColor, ReadOnly } from "@rangex/solid";
import { createMemo } from "solid-js";

import { useEditorContext } from "#context";

import { ToolbarColorPicker } from "../_Utilities";

/**
 * Note: Gradient-colors are not supported yet.
 */
export const BackgroundColorToolbarButton = () => {
  const editor = useEditorContext();
  const { formatting, readOnly } = editor;

  if (!formatting) {
    throw new Error("Formatting can't be undefined.");
  }

  const $backgroundColor = BackgroundColor(formatting);
  const $readOnly = ReadOnly(readOnly);

  const disabled = createMemo(() => $backgroundColor.disabled() || !!$readOnly?.enabled());

  return (
    <ToolbarColorPicker
      label="Background color"
      iconName="PaintBucket"
      values={$backgroundColor.values()}
      disabled={disabled()}
      defaultColors={{ light: "white", dark: "black" }}
      applyColor={(color) => formatting.backgroundColor.set(color)}
    />
  );
};
