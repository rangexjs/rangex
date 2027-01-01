import { componentDropdown } from "../ComponentDropdown";
import { AccordionItemEntry, SeparatorEntry } from "../ComponentDropdownEntries";
import { subToolbar } from "../SubToolbar";
import type { Toolbar } from "../Toolbar-types";
import {
  BackgroundColorButton,
  BlockQuoteButton,
  BoldButton,
  CheckboxListButton,
  CodeBlockButton,
  CodeButton,
  ColorButton,
  FindReplaceButton,
  FontFamilyButton,
  FontSizeButton,
  IndentationButton,
  ItalicButton,
  LetterSpacingButton,
  LineHeightButton,
  LineLocalNameButton,
  LineSpacingButton,
  LinkButton,
  OrderedListButton,
  ReadOnlyButton,
  RedoButton,
  RemoveFormatButton,
  SourcePlaceholderButton,
  StrikethroughButton,
  SubscriptButton,
  SuperscriptButton,
  SymbolsButton,
  TableButton,
  TemplateVariableButton,
  TextAlignButton,
  UnderlineButton,
  UndoButton,
  UnorderedListButton,
} from "../ToolbarButtons";

/**
 * Every built-in button. The ones without their extension aren't shown.
 */
export const defaultToolbar: Toolbar = {
  wide: [
    [
      [UndoButton, RedoButton],
      [
        TableButton,
        UnorderedListButton,
        OrderedListButton,
        CheckboxListButton,
        CodeBlockButton,
        BlockQuoteButton,
        SourcePlaceholderButton,
        componentDropdown({ entries: [AccordionItemEntry, SeparatorEntry] }),
        SymbolsButton,
        LinkButton,
        TemplateVariableButton,
      ],
      [FindReplaceButton, ReadOnlyButton],
    ],
    [
      [LineLocalNameButton],
      [
        BoldButton,
        ItalicButton,
        UnderlineButton,
        StrikethroughButton,
        ColorButton,
        BackgroundColorButton,
        LetterSpacingButton,
        FontSizeButton,
        FontFamilyButton,
        SubscriptButton,
        SuperscriptButton,
        CodeButton,
        RemoveFormatButton,
      ],
      [TextAlignButton, LineHeightButton, IndentationButton, LineSpacingButton],
    ],
  ],
  narrow: [
    [UndoButton, RedoButton],
    [
      subToolbar({
        label: "Formatting",
        icon: "TextAa",
        groups: [
          [LineLocalNameButton],
          [BoldButton, ItalicButton, UnderlineButton, StrikethroughButton],
          [ColorButton, BackgroundColorButton],
          [FontSizeButton, FontFamilyButton],
          [SubscriptButton, SuperscriptButton, CodeButton, RemoveFormatButton],
          [
            TextAlignButton,
            LineHeightButton,
            IndentationButton,
            LineSpacingButton,
            LetterSpacingButton,
          ],
        ],
      }),
      subToolbar({
        label: "Components",
        icon: "Plus",
        groups: [
          [TableButton],
          [UnorderedListButton, OrderedListButton, CheckboxListButton],
          [BlockQuoteButton, CodeBlockButton],
          [
            SourcePlaceholderButton,
            componentDropdown({ entries: [AccordionItemEntry, SeparatorEntry] }),
          ],
        ],
      }),
    ],
    [BoldButton, ItalicButton],
    [LinkButton, SymbolsButton, TemplateVariableButton],
    [FindReplaceButton, ReadOnlyButton],
  ],
};
