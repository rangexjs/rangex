import type { FormattingSelectionStyles, FormattingToggleButton } from "../FormattingAdapter-types";
import { isRemoveLineDisabled, isRemoveTextDisabled } from "../IsRemoveFormatDisabled";
import type {
  CreateSelectionStylesParams,
  CreateToggleButtonParams,
} from "./CreateSelectionStyles-types";

const createToggleButton = ({ toggleState }: CreateToggleButtonParams): FormattingToggleButton => {
  const { disabled, pressed } = toggleState;

  const checked = pressed === "true" || pressed === "mixed";

  const toggleButton: FormattingToggleButton = { disabled, pressed, checked };

  return toggleButton;
};

/*
 * Turns the formatting computed from the selection into the public selection styles: each toggle gets whether it's
 * checked, and lineFormat/textFormat whether there's any line or text formatting to remove.
 */
export const createSelectionStyles = ({
  formatting,
}: CreateSelectionStylesParams): FormattingSelectionStyles => {
  const removeLineDisabled = isRemoveLineDisabled({
    indentation: formatting.indentation,
    lineHeight: formatting.lineHeight,
    lineSpacing: formatting.lineSpacing,
    textAlign: formatting.textAlign,
  });

  const removeTextDisabled = isRemoveTextDisabled({
    backgroundColor: formatting.backgroundColor,
    bold: formatting.bold,
    code: formatting.code,
    color: formatting.color,
    fontFamily: formatting.fontFamily,
    fontSize: formatting.fontSize,
    italic: formatting.italic,
    letterSpacing: formatting.letterSpacing,
    strikethrough: formatting.strikethrough,
    subscript: formatting.subscript,
    superscript: formatting.superscript,
    underline: formatting.underline,
  });

  const selectionStyles: FormattingSelectionStyles = {
    backgroundColor: formatting.backgroundColor,
    color: formatting.color,
    fontFamily: formatting.fontFamily,
    fontSize: formatting.fontSize,
    indentation: formatting.indentation,
    letterSpacing: formatting.letterSpacing,
    lineHeight: formatting.lineHeight,
    lineLocalName: formatting.lineLocalName,
    lineSpacing: formatting.lineSpacing,
    textAlign: formatting.textAlign,
    bold: createToggleButton({ toggleState: formatting.bold }),
    code: createToggleButton({ toggleState: formatting.code }),
    italic: createToggleButton({ toggleState: formatting.italic }),
    subscript: createToggleButton({ toggleState: formatting.subscript }),
    superscript: createToggleButton({ toggleState: formatting.superscript }),
    strikethrough: createToggleButton({ toggleState: formatting.strikethrough }),
    underline: createToggleButton({ toggleState: formatting.underline }),
    lineFormat: { disabled: removeLineDisabled },
    textFormat: { disabled: removeTextDisabled },
  };

  return selectionStyles;
};
