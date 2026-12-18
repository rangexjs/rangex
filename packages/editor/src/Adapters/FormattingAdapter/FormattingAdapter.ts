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
import { createDerivedState, createEmitter, extendObjectProperties } from "#utilities";

import { createFieldFactory } from "./CreateFieldFactory";
import { createSelectionStyles } from "./CreateSelectionStyles";
import { createTogglePressedGetter } from "./CreateTogglePressedGetter";
import { disabledFormattingState } from "./FormattingAdapter-default";
import type {
  CreateFormattingAdapterParams,
  CreateFormattingAdapterResult,
  FormattingConfigPort,
  FormattingConfigPortProps,
  FormattingLineLocalNameValue,
  FormattingPublicPort,
  FormattingPublicPortProps,
  OnFormattingChangeCallbackFn,
} from "./FormattingAdapter-types";

export const createFormattingAdapter = (
  ...params: CreateFormattingAdapterParams
): CreateFormattingAdapterResult => {
  const [{ whenMixed = "apply" }, { scheduler }] = params;

  // States
  const selectionStylesState = createDerivedState({
    initialState: createSelectionStyles({ formatting: disabledFormattingState }),
    scheduler,
  });

  // CommandListeners
  const formattingChangeEmitter = createEmitter<OnFormattingChangeCallbackFn>();

  const createField = createFieldFactory({ selectionStylesState });

  const getTogglePressed = createTogglePressedGetter({ selectionStylesState });

  const backgroundColor = extendObjectProperties(createField({ key: "backgroundColor" }), {
    set(value: BackgroundColorValue | null) {
      formattingChangeEmitter.emit({ backgroundColor: value });
    },
  });

  const bold = extendObjectProperties(createField({ key: "bold" }), {
    toggle(force?: boolean) {
      const pressed = getTogglePressed({ key: "bold", force });

      formattingChangeEmitter.emit({ bold: pressed });
    },
  });

  const code = extendObjectProperties(createField({ key: "code" }), {
    toggle(force?: boolean) {
      const pressed = getTogglePressed({ key: "code", force });

      formattingChangeEmitter.emit({ code: pressed });
    },
  });

  const color = extendObjectProperties(createField({ key: "color" }), {
    set(value: ColorValue | null) {
      formattingChangeEmitter.emit({ color: value });
    },
  });

  const fontFamily = extendObjectProperties(createField({ key: "fontFamily" }), {
    set(value: FontFamilyValue | null) {
      formattingChangeEmitter.emit({ fontFamily: value });
    },
  });

  const fontSize = extendObjectProperties(createField({ key: "fontSize" }), {
    set(value: FontSizeValue | null) {
      formattingChangeEmitter.emit({ fontSize: value });
    },
  });

  const indentation = extendObjectProperties(createField({ key: "indentation" }), {
    set(value: TextIndentValue | null) {
      formattingChangeEmitter.emit({ indentation: value });
    },
  });

  const italic = extendObjectProperties(createField({ key: "italic" }), {
    toggle(force?: boolean) {
      const pressed = getTogglePressed({ key: "italic", force });

      formattingChangeEmitter.emit({ italic: pressed });
    },
  });

  const letterSpacing = extendObjectProperties(createField({ key: "letterSpacing" }), {
    set(value: LetterSpacingValue | null) {
      formattingChangeEmitter.emit({ letterSpacing: value });
    },
  });

  const lineHeight = extendObjectProperties(createField({ key: "lineHeight" }), {
    set(value: LineHeightValue | null) {
      formattingChangeEmitter.emit({ lineHeight: value });
    },
  });

  const lineLocalName = extendObjectProperties(createField({ key: "lineLocalName" }), {
    set(value: FormattingLineLocalNameValue) {
      formattingChangeEmitter.emit({ lineLocalName: value });
    },
  });

  const lineSpacing = extendObjectProperties(createField({ key: "lineSpacing" }), {
    set(value: PaddingBlockValue | null) {
      formattingChangeEmitter.emit({ lineSpacing: value });
    },
  });

  const subscript = extendObjectProperties(createField({ key: "subscript" }), {
    toggle(force?: boolean) {
      const pressed = getTogglePressed({ key: "subscript", force });

      formattingChangeEmitter.emit({ subscript: pressed });
    },
  });

  const superscript = extendObjectProperties(createField({ key: "superscript" }), {
    toggle(force?: boolean) {
      const pressed = getTogglePressed({ key: "superscript", force });

      formattingChangeEmitter.emit({ superscript: pressed });
    },
  });

  const strikethrough = extendObjectProperties(createField({ key: "strikethrough" }), {
    toggle(force?: boolean) {
      const pressed = getTogglePressed({ key: "strikethrough", force });

      formattingChangeEmitter.emit({ strikethrough: pressed });
    },
  });

  const textAlign = extendObjectProperties(createField({ key: "textAlign" }), {
    set(value: TextAlignValue | null) {
      formattingChangeEmitter.emit({ textAlign: value });
    },
  });

  const underline = extendObjectProperties(createField({ key: "underline" }), {
    toggle(force?: boolean) {
      const pressed = getTogglePressed({ key: "underline", force });

      formattingChangeEmitter.emit({ underline: pressed });
    },
  });

  const lineFormat = extendObjectProperties(createField({ key: "lineFormat" }), {
    remove() {
      formattingChangeEmitter.emit({
        indentation: null,
        lineHeight: null,
        lineSpacing: null,
        textAlign: null,
      });
    },
  });

  // Each toggle field is sent as "true" — not the value to set, but the
  // currently-applied state the Editor is being told to turn off. Toggle
  // fields in FormattingActionState always mean "this is on, flip it."
  const textFormat = extendObjectProperties(createField({ key: "textFormat" }), {
    remove() {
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
  });

  const configPort: FormattingConfigPort = extendObjectProperties({}, {
    get whenMixed() {
      return whenMixed;
    },

    bindSelectionStyles({ compute, sources }) {
      const unbind = selectionStylesState.bind({
        compute: (params) => {
          const formatting = compute(params);

          const styles = createSelectionStyles({ formatting });

          return styles;
        },
        sources,
      });

      return unbind;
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

    get lineFormat() {
      return lineFormat;
    },

    get textFormat() {
      return textFormat;
    },

    refresh() {
      selectionStylesState.refresh();
    },
  } satisfies FormattingPublicPortProps);

  return { configPort, publicPort };
};
