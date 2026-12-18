import type {
  FormattingBackgroundColorState,
  FormattingColorState,
  FormattingFontFamilyState,
  FormattingFontSizeState,
  FormattingIndentationState,
  FormattingLetterSpacingState,
  FormattingLineHeightState,
  FormattingLineSpacingState,
  FormattingTextAlignState,
  FormattingToggleState,
} from "../FormattingAdapter-types";

export interface IsRemoveLineDisabledParams {
  indentation: FormattingIndentationState;
  lineHeight: FormattingLineHeightState;
  lineSpacing: FormattingLineSpacingState;
  textAlign: FormattingTextAlignState;
}

export interface IsRemoveTextDisabledParams {
  backgroundColor: FormattingBackgroundColorState;
  bold: FormattingToggleState;
  code: FormattingToggleState;
  color: FormattingColorState;
  fontFamily: FormattingFontFamilyState;
  fontSize: FormattingFontSizeState;
  italic: FormattingToggleState;
  letterSpacing: FormattingLetterSpacingState;
  strikethrough: FormattingToggleState;
  subscript: FormattingToggleState;
  superscript: FormattingToggleState;
  underline: FormattingToggleState;
}
