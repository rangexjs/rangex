import type {
  BackgroundColorValue,
  ColorValue,
  FontFamilyValue,
  FontSizeValue,
  LetterSpacingValue,
  LineHeightValue,
  PaddingBlockValue,
  TextAlignValue,
  TextIndentValue,
} from "#structured-style";
import type { BindDerivedStateParams, ReadableState } from "#utilities";

import type { CreateAdapterParams } from "../_Utilities";

export type FormattingWhenMixed = "apply" | "remove";

export type FormattingTogglePressed = "true" | "false" | "mixed";

export interface FormattingToggleState {
  disabled: boolean;
  pressed: FormattingTogglePressed;
}

export interface FormattingToggleButton extends FormattingToggleState {
  checked: boolean;
}

export interface CreateToggleButtonParams extends FormattingToggleState {}

export type FormattingLineLocalNameValue = "p" | `h${1 | 2 | 3 | 4 | 5 | 6}`;

export interface FormattingBackgroundColorState {
  disabled: boolean;
  values: Set<BackgroundColorValue>;
}

export interface FormattingBoldState extends FormattingToggleButton {}

export interface FormattingCodeState extends FormattingToggleButton {}

export interface FormattingColorState {
  disabled: boolean;
  values: Set<ColorValue>;
}

export interface FormattingFontFamilyState {
  disabled: boolean;
  hasUnset: boolean;
  values: Set<FontFamilyValue>;
}

export interface FormattingFontSizeState {
  disabled: boolean;
  hasUnset: boolean;
  values: Set<FontSizeValue>;
}

export interface FormattingIndentationState {
  disabled: boolean;
  hasUnset: boolean;
  values: Set<TextIndentValue>;
}

export interface FormattingItalicState extends FormattingToggleButton {}

export interface FormattingLetterSpacingState {
  disabled: boolean;
  values: Set<LetterSpacingValue>;
}

export interface FormattingLineHeightState {
  disabled: boolean;
  hasUnset: boolean;
  values: Set<LineHeightValue>;
}

export interface FormattingLineLocalNameState {
  disabled: boolean;
  values: Set<FormattingLineLocalNameValue>;
}

export interface FormattingLineSpacingState {
  disabled: boolean;
  hasUnset: boolean;
  values: Set<PaddingBlockValue>;
}

export interface FormattingSubscriptState extends FormattingToggleButton {}

export interface FormattingSuperscriptState extends FormattingToggleButton {}

export interface FormattingStrikethroughState extends FormattingToggleButton {}

export interface FormattingTextAlignState {
  disabled: boolean;
  hasUnset: boolean;
  values: Set<TextAlignValue>;
}

export interface FormattingUnderlineState extends FormattingToggleButton {}

export interface FormattingRemoveLineState {
  disabled: boolean;
}

export interface FormattingRemoveTextState {
  disabled: boolean;
}

export interface FormattingState {
  backgroundColor: FormattingBackgroundColorState;
  bold: FormattingToggleState;
  code: FormattingToggleState;
  color: FormattingColorState;
  fontFamily: FormattingFontFamilyState;
  fontSize: FormattingFontSizeState;
  indentation: FormattingIndentationState;
  italic: FormattingToggleState;
  letterSpacing: FormattingLetterSpacingState;
  lineHeight: FormattingLineHeightState;
  lineLocalName: FormattingLineLocalNameState;
  lineSpacing: FormattingLineSpacingState;
  subscript: FormattingToggleState;
  superscript: FormattingToggleState;
  strikethrough: FormattingToggleState;
  textAlign: FormattingTextAlignState;
  underline: FormattingToggleState;
}

export interface FormattingActionState {
  backgroundColor?: BackgroundColorValue | null;
  bold?: FormattingTogglePressed;
  code?: FormattingTogglePressed;
  color?: ColorValue | null;
  fontFamily?: FontFamilyValue | null;
  fontSize?: FontSizeValue | null;
  indentation?: TextIndentValue | null;
  italic?: FormattingTogglePressed;
  letterSpacing?: LetterSpacingValue | null;
  lineHeight?: LineHeightValue | null;
  lineLocalName?: FormattingLineLocalNameValue;
  lineSpacing?: PaddingBlockValue | null;
  subscript?: FormattingTogglePressed;
  superscript?: FormattingTogglePressed;
  strikethrough?: FormattingTogglePressed;
  textAlign?: TextAlignValue | null;
  underline?: FormattingTogglePressed;
}

export type OnFormattingChangeCallbackFn = (params: FormattingActionState) => void;

export interface FormattingConfigPortProps {
  readonly whenMixed: FormattingWhenMixed;

  bindFormatting(params: BindDerivedStateParams<FormattingState>): () => void;
  onFormattingChange(callback: OnFormattingChangeCallbackFn): () => void;
}

export interface FormattingConfigPort extends FormattingConfigPortProps {}

export interface FormattingPublicPortProps {
  readonly backgroundColor: ReadableState<FormattingBackgroundColorState>;
  readonly bold: ReadableState<FormattingBoldState>;
  readonly code: ReadableState<FormattingCodeState>;
  readonly color: ReadableState<FormattingColorState>;
  readonly fontFamily: ReadableState<FormattingFontFamilyState>;
  readonly fontSize: ReadableState<FormattingFontSizeState>;
  readonly indentation: ReadableState<FormattingIndentationState>;
  readonly italic: ReadableState<FormattingItalicState>;
  readonly letterSpacing: ReadableState<FormattingLetterSpacingState>;
  readonly lineHeight: ReadableState<FormattingLineHeightState>;
  readonly lineLocalName: ReadableState<FormattingLineLocalNameState>;
  readonly lineSpacing: ReadableState<FormattingLineSpacingState>;
  readonly subscript: ReadableState<FormattingSubscriptState>;
  readonly superscript: ReadableState<FormattingSuperscriptState>;
  readonly strikethrough: ReadableState<FormattingStrikethroughState>;
  readonly textAlign: ReadableState<FormattingTextAlignState>;
  readonly underline: ReadableState<FormattingUnderlineState>;
  readonly removeLine: ReadableState<FormattingRemoveLineState>;
  readonly removeText: ReadableState<FormattingRemoveTextState>;

  setBackgroundColor(backgroundColor: BackgroundColorValue | null): void;
  toggleBold(): void;
  toggleCode(): void;
  setColor(color: ColorValue | null): void;
  setFontFamily(fontFamily: FontFamilyValue | null): void;
  setFontSize(fontSize: FontSizeValue | null): void;
  setIndentation(indentation: TextIndentValue | null): void;
  toggleItalic(): void;
  setLetterSpacing(letterSpacing: LetterSpacingValue | null): void;
  setLineHeight(lineHeight: LineHeightValue | null): void;
  setLineLocalName(lineLocalName: FormattingLineLocalNameValue): void;
  setLineSpacing(lineSpacing: PaddingBlockValue | null): void;
  toggleSubscript(): void;
  toggleSuperscript(): void;
  toggleStrikethrough(): void;
  setTextAlign(textAlign: TextAlignValue | null): void;
  toggleUnderline(): void;
  removeLineFormat(): void;
  removeTextFormat(): void;
}

export interface FormattingPublicPort extends FormattingPublicPortProps {}

export interface FormattingAdapter {
  configPort: FormattingConfigPort;
  publicPort: FormattingPublicPort;
}

export interface FormattingSettings {
  whenMixed?: FormattingWhenMixed;
}

export interface CreateFormattingAdapterParams extends CreateAdapterParams<FormattingSettings> {}

export interface CreateFormattingAdapterResult extends FormattingAdapter {}
