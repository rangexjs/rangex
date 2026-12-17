import {
  createDerivedState,
  createEmitter,
  createReadableState,
  extendObjectProperties,
} from "#utilities";

import type {
  CreateFormattingAdapterParams,
  CreateFormattingAdapterResult,
  CreateToggleButtonParams,
  FormattingBackgroundColorState,
  FormattingBoldState,
  FormattingCodeState,
  FormattingColorState,
  FormattingConfigPort,
  FormattingConfigPortProps,
  FormattingFontFamilyState,
  FormattingFontSizeState,
  FormattingIndentationState,
  FormattingItalicState,
  FormattingLetterSpacingState,
  FormattingLineHeightState,
  FormattingLineLocalNameState,
  FormattingLineSpacingState,
  FormattingPublicPort,
  FormattingPublicPortProps,
  FormattingRemoveLineState,
  FormattingRemoveTextState,
  FormattingStrikethroughState,
  FormattingSubscriptState,
  FormattingSuperscriptState,
  FormattingTextAlignState,
  FormattingToggleButton,
  FormattingUnderlineState,
  OnFormattingChangeCallbackFn,
} from "./FormattingAdapter-types";
import { isRemoveLineDisabled, isRemoveTextDisabled } from "./IsRemoveFormatDisabled";

export const createFormattingAdapter = (
  ...params: CreateFormattingAdapterParams
): CreateFormattingAdapterResult => {
  const [{ whenMixed = "apply" }, { scheduler }] = params;

  const createToggleButton = ({
    disabled,
    pressed,
  }: CreateToggleButtonParams): FormattingToggleButton => ({
    disabled,
    pressed,
    get checked() {
      return this.pressed === "true" || this.pressed === "mixed";
    },
  });

  // States
  const backgroundColorState = createDerivedState<FormattingBackgroundColorState>({
    initialState: {
      disabled: true,
      values: new Set(),
    },
    scheduler,
  });
  const boldState = createDerivedState<FormattingBoldState>({
    initialState: createToggleButton({ disabled: true, pressed: "false" }),
    scheduler,
  });
  const codeState = createDerivedState<FormattingCodeState>({
    initialState: createToggleButton({ disabled: true, pressed: "false" }),
    scheduler,
  });
  const colorState = createDerivedState<FormattingColorState>({
    initialState: {
      disabled: true,
      values: new Set(),
    },
    scheduler,
  });
  const fontFamilyState = createDerivedState<FormattingFontFamilyState>({
    initialState: {
      disabled: true,
      hasUnset: true,
      values: new Set(),
    },
    scheduler,
  });
  const fontSizeState = createDerivedState<FormattingFontSizeState>({
    initialState: {
      disabled: true,
      hasUnset: true,
      values: new Set(),
    },
    scheduler,
  });
  const indentationState = createDerivedState<FormattingIndentationState>({
    initialState: {
      disabled: true,
      hasUnset: true,
      values: new Set(),
    },
    scheduler,
  });
  const italicState = createDerivedState<FormattingItalicState>({
    initialState: createToggleButton({ disabled: true, pressed: "false" }),
    scheduler,
  });
  const letterSpacingState = createDerivedState<FormattingLetterSpacingState>({
    initialState: {
      disabled: true,
      values: new Set(),
    },
    scheduler,
  });
  const lineHeightState = createDerivedState<FormattingLineHeightState>({
    initialState: {
      disabled: true,
      hasUnset: true,
      values: new Set(),
    },
    scheduler,
  });
  const lineLocalNameState = createDerivedState<FormattingLineLocalNameState>({
    initialState: {
      disabled: true,
      values: new Set(),
    },
    scheduler,
  });
  const lineSpacingState = createDerivedState<FormattingLineSpacingState>({
    initialState: {
      disabled: true,
      hasUnset: true,
      values: new Set(),
    },
    scheduler,
  });
  const subscriptState = createDerivedState<FormattingSubscriptState>({
    initialState: createToggleButton({ disabled: true, pressed: "false" }),
    scheduler,
  });
  const superscriptState = createDerivedState<FormattingSuperscriptState>({
    initialState: createToggleButton({ disabled: true, pressed: "false" }),
    scheduler,
  });
  const strikethroughState = createDerivedState<FormattingStrikethroughState>({
    initialState: createToggleButton({ disabled: true, pressed: "false" }),
    scheduler,
  });
  const textAlignState = createDerivedState<FormattingTextAlignState>({
    initialState: {
      disabled: true,
      hasUnset: true,
      values: new Set(),
    },
    scheduler,
  });
  const underlineState = createDerivedState<FormattingUnderlineState>({
    initialState: createToggleButton({ disabled: true, pressed: "false" }),
    scheduler,
  });
  const removeLineState = createDerivedState<FormattingRemoveLineState>({
    initialState: { disabled: true },
    scheduler,
  });
  const removeTextState = createDerivedState<FormattingRemoveTextState>({
    initialState: { disabled: true },
    scheduler,
  });

  const backgroundColor = createReadableState({ state: backgroundColorState });
  const bold = createReadableState({ state: boldState });
  const code = createReadableState({ state: codeState });
  const color = createReadableState({ state: colorState });
  const fontFamily = createReadableState({ state: fontFamilyState });
  const fontSize = createReadableState({ state: fontSizeState });
  const indentation = createReadableState({ state: indentationState });
  const italic = createReadableState({ state: italicState });
  const letterSpacing = createReadableState({ state: letterSpacingState });
  const lineHeight = createReadableState({ state: lineHeightState });
  const lineLocalName = createReadableState({ state: lineLocalNameState });
  const lineSpacing = createReadableState({ state: lineSpacingState });
  const subscript = createReadableState({ state: subscriptState });
  const superscript = createReadableState({ state: superscriptState });
  const strikethrough = createReadableState({ state: strikethroughState });
  const textAlign = createReadableState({ state: textAlignState });
  const underline = createReadableState({ state: underlineState });
  const removeLine = createReadableState({ state: removeLineState });
  const removeText = createReadableState({ state: removeTextState });

  // CommandListeners
  const formattingChangeEmitter = createEmitter<OnFormattingChangeCallbackFn>();

  const configPort: FormattingConfigPort = extendObjectProperties({}, {
    get whenMixed() {
      return whenMixed;
    },

    bindFormatting({ compute, sources }) {
      const unbinds = [
        backgroundColorState.bind({ compute: () => compute().backgroundColor, sources }),
        boldState.bind({ compute: () => createToggleButton(compute().bold), sources }),
        codeState.bind({ compute: () => createToggleButton(compute().code), sources }),
        colorState.bind({ compute: () => compute().color, sources }),
        fontFamilyState.bind({ compute: () => compute().fontFamily, sources }),
        fontSizeState.bind({ compute: () => compute().fontSize, sources }),
        indentationState.bind({ compute: () => compute().indentation, sources }),
        italicState.bind({ compute: () => createToggleButton(compute().italic), sources }),
        letterSpacingState.bind({ compute: () => compute().letterSpacing, sources }),
        lineHeightState.bind({ compute: () => compute().lineHeight, sources }),
        lineLocalNameState.bind({ compute: () => compute().lineLocalName, sources }),
        lineSpacingState.bind({ compute: () => compute().lineSpacing, sources }),
        subscriptState.bind({ compute: () => createToggleButton(compute().subscript), sources }),
        superscriptState.bind({
          compute: () => createToggleButton(compute().superscript),
          sources,
        }),
        strikethroughState.bind({
          compute: () => createToggleButton(compute().strikethrough),
          sources,
        }),
        textAlignState.bind({ compute: () => compute().textAlign, sources }),
        underlineState.bind({ compute: () => createToggleButton(compute().underline), sources }),
        removeLineState.bind({
          compute: () => {
            const disabled = isRemoveLineDisabled({
              indentation: indentationState.get(),
              lineHeight: lineHeightState.get(),
              lineSpacing: lineSpacingState.get(),
              textAlign: textAlignState.get(),
            });

            return { disabled };
          },
          sources,
        }),
        removeTextState.bind({
          compute: () => {
            const disabled = isRemoveTextDisabled({
              backgroundColor: backgroundColorState.get(),
              bold: boldState.get(),
              code: codeState.get(),
              color: colorState.get(),
              fontFamily: fontFamilyState.get(),
              fontSize: fontSizeState.get(),
              italic: italicState.get(),
              letterSpacing: letterSpacingState.get(),
              strikethrough: strikethroughState.get(),
              subscript: subscriptState.get(),
              superscript: superscriptState.get(),
              underline: underlineState.get(),
            });

            return { disabled };
          },
          sources,
        }),
      ];

      return () => {
        for (const unbind of unbinds) {
          unbind();
        }
      };
    },

    onFormattingChange(callback) {
      return formattingChangeEmitter.subscribe(callback);
    },
  } satisfies FormattingConfigPortProps);

  const publicPort: FormattingPublicPort = extendObjectProperties({}, {
    get backgroundColor() {
      return backgroundColor;
    },

    get bold() {
      return bold;
    },

    get code() {
      return code;
    },

    get color() {
      return color;
    },

    get fontFamily() {
      return fontFamily;
    },

    get fontSize() {
      return fontSize;
    },

    get indentation() {
      return indentation;
    },

    get italic() {
      return italic;
    },

    get letterSpacing() {
      return letterSpacing;
    },

    get lineHeight() {
      return lineHeight;
    },

    get lineLocalName() {
      return lineLocalName;
    },

    get lineSpacing() {
      return lineSpacing;
    },

    get subscript() {
      return subscript;
    },

    get superscript() {
      return superscript;
    },

    get strikethrough() {
      return strikethrough;
    },

    get textAlign() {
      return textAlign;
    },

    get underline() {
      return underline;
    },

    get removeLine() {
      return removeLine;
    },

    get removeText() {
      return removeText;
    },

    setBackgroundColor(backgroundColor) {
      formattingChangeEmitter.emit({ backgroundColor });
    },

    toggleBold() {
      formattingChangeEmitter.emit({ bold: boldState.get().pressed });
    },

    toggleCode() {
      formattingChangeEmitter.emit({ code: codeState.get().pressed });
    },

    setColor(color) {
      formattingChangeEmitter.emit({ color });
    },

    setFontFamily(fontFamily) {
      formattingChangeEmitter.emit({ fontFamily });
    },

    setFontSize(fontSize) {
      formattingChangeEmitter.emit({ fontSize });
    },

    setIndentation(indentation) {
      formattingChangeEmitter.emit({ indentation });
    },

    toggleItalic() {
      formattingChangeEmitter.emit({ italic: italicState.get().pressed });
    },

    setLetterSpacing(letterSpacing) {
      formattingChangeEmitter.emit({ letterSpacing });
    },

    setLineHeight(lineHeight) {
      formattingChangeEmitter.emit({ lineHeight });
    },

    setLineLocalName(lineLocalName) {
      formattingChangeEmitter.emit({ lineLocalName });
    },

    setLineSpacing(lineSpacing) {
      formattingChangeEmitter.emit({ lineSpacing });
    },

    toggleSubscript() {
      formattingChangeEmitter.emit({ subscript: subscriptState.get().pressed });
    },

    toggleSuperscript() {
      formattingChangeEmitter.emit({
        superscript: superscriptState.get().pressed,
      });
    },

    toggleStrikethrough() {
      formattingChangeEmitter.emit({
        strikethrough: strikethroughState.get().pressed,
      });
    },

    setTextAlign(textAlign) {
      formattingChangeEmitter.emit({ textAlign });
    },

    toggleUnderline() {
      formattingChangeEmitter.emit({ underline: underlineState.get().pressed });
    },

    removeLineFormat() {
      formattingChangeEmitter.emit({
        indentation: null,
        lineHeight: null,
        lineSpacing: null,
        textAlign: null,
      });
    },

    // Each toggle field is sent as "true" — not the value to set, but the
    // currently-applied state the Editor is being told to turn off. Toggle
    // fields in FormattingActionState always mean "this is on, flip it."
    removeTextFormat() {
      formattingChangeEmitter.emit({
        backgroundColor: null,
        bold: "true",
        code: "true",
        color: null,
        fontFamily: null,
        fontSize: null,
        italic: "true",
        letterSpacing: null,
        strikethrough: "true",
        subscript: "true",
        superscript: "true",
        underline: "true",
      });
    },
  } satisfies FormattingPublicPortProps);

  return { configPort, publicPort };
};
