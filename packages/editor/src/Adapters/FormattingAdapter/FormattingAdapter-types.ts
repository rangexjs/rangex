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
import type { BindDerivedStateParams, OnStateUpdateCallbackFn } from "#utilities";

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

export interface FormattingLineFormatState {
  disabled: boolean;
}

export interface FormattingTextFormatState {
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

export interface FormattingSelectionStyles {
  backgroundColor: FormattingBackgroundColorState;
  bold: FormattingBoldState;
  code: FormattingCodeState;
  color: FormattingColorState;
  fontFamily: FormattingFontFamilyState;
  fontSize: FormattingFontSizeState;
  indentation: FormattingIndentationState;
  italic: FormattingItalicState;
  letterSpacing: FormattingLetterSpacingState;
  lineHeight: FormattingLineHeightState;
  lineLocalName: FormattingLineLocalNameState;
  lineSpacing: FormattingLineSpacingState;
  subscript: FormattingSubscriptState;
  superscript: FormattingSuperscriptState;
  strikethrough: FormattingStrikethroughState;
  textAlign: FormattingTextAlignState;
  underline: FormattingUnderlineState;
  lineFormat: FormattingLineFormatState;
  textFormat: FormattingTextFormatState;
}

export interface FormattingField<State> {
  get(): State;
  subscribe(callback: OnStateUpdateCallbackFn<State>): () => void;
}

export interface FormattingToggleField<State> extends FormattingField<State> {
  toggle(force?: boolean): void;
}

export interface FormattingValueField<State, Value> extends FormattingField<State> {
  set(value: Value): void;
}

export interface FormattingRemovableField<State> extends FormattingField<State> {
  remove(): void;
}

export type FormattingToggleKey =
  | "bold"
  | "code"
  | "italic"
  | "subscript"
  | "superscript"
  | "strikethrough"
  | "underline";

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

  bindSelectionStyles(params: BindDerivedStateParams<FormattingState>): () => void;
  onFormattingChange(callback: OnFormattingChangeCallbackFn): () => void;
}

export interface FormattingConfigPort extends FormattingConfigPortProps {}

export interface FormattingPublicPortProps {
  readonly backgroundColor: FormattingValueField<
    FormattingBackgroundColorState,
    BackgroundColorValue | null
  >;
  readonly bold: FormattingToggleField<FormattingBoldState>;
  readonly code: FormattingToggleField<FormattingCodeState>;
  readonly color: FormattingValueField<FormattingColorState, ColorValue | null>;
  readonly fontFamily: FormattingValueField<FormattingFontFamilyState, FontFamilyValue | null>;
  readonly fontSize: FormattingValueField<FormattingFontSizeState, FontSizeValue | null>;
  readonly indentation: FormattingValueField<FormattingIndentationState, TextIndentValue | null>;
  readonly italic: FormattingToggleField<FormattingItalicState>;
  readonly letterSpacing: FormattingValueField<
    FormattingLetterSpacingState,
    LetterSpacingValue | null
  >;
  readonly lineHeight: FormattingValueField<FormattingLineHeightState, LineHeightValue | null>;
  readonly lineLocalName: FormattingValueField<
    FormattingLineLocalNameState,
    FormattingLineLocalNameValue
  >;
  readonly lineSpacing: FormattingValueField<FormattingLineSpacingState, PaddingBlockValue | null>;
  readonly subscript: FormattingToggleField<FormattingSubscriptState>;
  readonly superscript: FormattingToggleField<FormattingSuperscriptState>;
  readonly strikethrough: FormattingToggleField<FormattingStrikethroughState>;
  readonly textAlign: FormattingValueField<FormattingTextAlignState, TextAlignValue | null>;
  readonly underline: FormattingToggleField<FormattingUnderlineState>;
  readonly lineFormat: FormattingRemovableField<FormattingLineFormatState>;
  readonly textFormat: FormattingRemovableField<FormattingTextFormatState>;

  refresh(): void;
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
