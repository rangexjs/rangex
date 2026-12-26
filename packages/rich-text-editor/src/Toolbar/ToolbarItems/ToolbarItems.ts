import {
  BackgroundColorToolbarButton,
  BlockQuoteToolbarButton,
  BoldToolbarButton,
  CheckboxListToolbarButton,
  CodeBlockToolbarButton,
  CodeToolbarButton,
  ColorToolbarButton,
  CustomComponentToolbarButton,
  FindReplaceToolbarButton,
  FontFamilyToolbarButton,
  FontSizeToolbarButton,
  HistoryBackToolbarButton,
  HistoryForwardToolbarButton,
  IndentationToolbarButton,
  ItalicToolbarButton,
  LetterSpacingToolbarButton,
  LineHeightToolbarButton,
  LineLocalNameToolbarButton,
  LineSpacingToolbarButton,
  LinkToolbarButton,
  OrderedListToolbarButton,
  ReadOnlyToolbarButton,
  RemoveFormatToolbarButton,
  SourcePlaceholderToolbarButton,
  StrikethroughToolbarButton,
  SubscriptToolbarButton,
  SuperscriptToolbarButton,
  SymbolsToolbarButton,
  TableToolbarButton,
  TemplateVariableToolbarButton,
  TextAlignToolbarButton,
  UnderlineToolbarButton,
  UnorderedListToolbarButton,
} from "#features";

import type { ToolbarItem } from "../Toolbar-types";

export const BackgroundColorButton: ToolbarItem = {
  component: BackgroundColorToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const BlockQuoteButton: ToolbarItem = {
  component: BlockQuoteToolbarButton,
  isAvailable: (editor) => !!editor.blockQuote,
};

export const BoldButton: ToolbarItem = {
  component: BoldToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const CheckboxListButton: ToolbarItem = {
  component: CheckboxListToolbarButton,
  isAvailable: (editor) => !!editor.todoList,
};

export const CodeButton: ToolbarItem = {
  component: CodeToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const CodeBlockButton: ToolbarItem = {
  component: CodeBlockToolbarButton,
  isAvailable: (editor) => !!editor.codeBlock,
};

export const ColorButton: ToolbarItem = {
  component: ColorToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const CustomComponentButton: ToolbarItem = {
  component: CustomComponentToolbarButton,
  isAvailable: (editor) => !!editor.accordionItem || !!editor.separator,
};

export const FindReplaceButton: ToolbarItem = {
  component: FindReplaceToolbarButton,
  isAvailable: (editor) => !!editor.findReplace,
};

export const FontFamilyButton: ToolbarItem = {
  component: FontFamilyToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const FontSizeButton: ToolbarItem = {
  component: FontSizeToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const IndentationButton: ToolbarItem = {
  component: IndentationToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const ItalicButton: ToolbarItem = {
  component: ItalicToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const LetterSpacingButton: ToolbarItem = {
  component: LetterSpacingToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const LineHeightButton: ToolbarItem = {
  component: LineHeightToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const LineLocalNameButton: ToolbarItem = {
  component: LineLocalNameToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const LineSpacingButton: ToolbarItem = {
  component: LineSpacingToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const LinkButton: ToolbarItem = {
  component: LinkToolbarButton,
  isAvailable: (editor) => !!editor.link,
};

export const OrderedListButton: ToolbarItem = {
  component: OrderedListToolbarButton,
  isAvailable: (editor) => !!editor.list,
};

export const ReadOnlyButton: ToolbarItem = {
  component: ReadOnlyToolbarButton,
  isAvailable: (editor) => !!editor.readOnly,
};

export const RedoButton: ToolbarItem = {
  component: HistoryForwardToolbarButton,
  isAvailable: (editor) => !!editor.undoRedo,
};

export const RemoveFormatButton: ToolbarItem = {
  component: RemoveFormatToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const SourcePlaceholderButton: ToolbarItem = {
  component: SourcePlaceholderToolbarButton,
  isAvailable: (editor) => !!editor.sourcePlaceholder,
};

export const StrikethroughButton: ToolbarItem = {
  component: StrikethroughToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const SubscriptButton: ToolbarItem = {
  component: SubscriptToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const SuperscriptButton: ToolbarItem = {
  component: SuperscriptToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const SymbolsButton: ToolbarItem = {
  component: SymbolsToolbarButton,
  isAvailable: (editor) => !!editor.symbols,
};

export const TableButton: ToolbarItem = {
  component: TableToolbarButton,
  isAvailable: (editor) => !!editor.table,
};

export const TemplateVariableButton: ToolbarItem = {
  component: TemplateVariableToolbarButton,
  isAvailable: (editor) => !!editor.templateVariable,
};

export const TextAlignButton: ToolbarItem = {
  component: TextAlignToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const UnderlineButton: ToolbarItem = {
  component: UnderlineToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const UndoButton: ToolbarItem = {
  component: HistoryBackToolbarButton,
  isAvailable: (editor) => !!editor.undoRedo,
};

export const UnorderedListButton: ToolbarItem = {
  component: UnorderedListToolbarButton,
  isAvailable: (editor) => !!editor.list,
};
