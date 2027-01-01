import {
  BackgroundColorToolbarButton,
  BlockQuoteToolbarButton,
  BoldToolbarButton,
  CheckboxListToolbarButton,
  CodeBlockToolbarButton,
  CodeToolbarButton,
  ColorToolbarButton,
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

import type { ToolbarButtonItem } from "../Toolbar-types";

export const BackgroundColorButton: ToolbarButtonItem = {
  type: "button",
  component: BackgroundColorToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const BlockQuoteButton: ToolbarButtonItem = {
  type: "button",
  component: BlockQuoteToolbarButton,
  isAvailable: (editor) => !!editor.blockQuote,
};

export const BoldButton: ToolbarButtonItem = {
  type: "button",
  component: BoldToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const CheckboxListButton: ToolbarButtonItem = {
  type: "button",
  component: CheckboxListToolbarButton,
  isAvailable: (editor) => !!editor.todoList,
};

export const CodeButton: ToolbarButtonItem = {
  type: "button",
  component: CodeToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const CodeBlockButton: ToolbarButtonItem = {
  type: "button",
  component: CodeBlockToolbarButton,
  isAvailable: (editor) => !!editor.codeBlock,
};

export const ColorButton: ToolbarButtonItem = {
  type: "button",
  component: ColorToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const FindReplaceButton: ToolbarButtonItem = {
  type: "button",
  component: FindReplaceToolbarButton,
  isAvailable: (editor) => !!editor.findReplace,
};

export const FontFamilyButton: ToolbarButtonItem = {
  type: "button",
  component: FontFamilyToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const FontSizeButton: ToolbarButtonItem = {
  type: "button",
  component: FontSizeToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const IndentationButton: ToolbarButtonItem = {
  type: "button",
  component: IndentationToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const ItalicButton: ToolbarButtonItem = {
  type: "button",
  component: ItalicToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const LetterSpacingButton: ToolbarButtonItem = {
  type: "button",
  component: LetterSpacingToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const LineHeightButton: ToolbarButtonItem = {
  type: "button",
  component: LineHeightToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const LineLocalNameButton: ToolbarButtonItem = {
  type: "button",
  component: LineLocalNameToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const LineSpacingButton: ToolbarButtonItem = {
  type: "button",
  component: LineSpacingToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const LinkButton: ToolbarButtonItem = {
  type: "button",
  component: LinkToolbarButton,
  isAvailable: (editor) => !!editor.link,
};

export const OrderedListButton: ToolbarButtonItem = {
  type: "button",
  component: OrderedListToolbarButton,
  isAvailable: (editor) => !!editor.list,
};

export const ReadOnlyButton: ToolbarButtonItem = {
  type: "button",
  component: ReadOnlyToolbarButton,
  isAvailable: (editor) => !!editor.readOnly,
};

export const RedoButton: ToolbarButtonItem = {
  type: "button",
  component: HistoryForwardToolbarButton,
  isAvailable: (editor) => !!editor.undoRedo,
};

export const RemoveFormatButton: ToolbarButtonItem = {
  type: "button",
  component: RemoveFormatToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const SourcePlaceholderButton: ToolbarButtonItem = {
  type: "button",
  component: SourcePlaceholderToolbarButton,
  isAvailable: (editor) => !!editor.sourcePlaceholder,
};

export const StrikethroughButton: ToolbarButtonItem = {
  type: "button",
  component: StrikethroughToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const SubscriptButton: ToolbarButtonItem = {
  type: "button",
  component: SubscriptToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const SuperscriptButton: ToolbarButtonItem = {
  type: "button",
  component: SuperscriptToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const SymbolsButton: ToolbarButtonItem = {
  type: "button",
  component: SymbolsToolbarButton,
  isAvailable: (editor) => !!editor.symbols,
};

export const TableButton: ToolbarButtonItem = {
  type: "button",
  component: TableToolbarButton,
  isAvailable: (editor) => !!editor.table,
};

export const TemplateVariableButton: ToolbarButtonItem = {
  type: "button",
  component: TemplateVariableToolbarButton,
  isAvailable: (editor) => !!editor.templateVariable,
};

export const TextAlignButton: ToolbarButtonItem = {
  type: "button",
  component: TextAlignToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const UnderlineButton: ToolbarButtonItem = {
  type: "button",
  component: UnderlineToolbarButton,
  isAvailable: (editor) => !!editor.formatting,
};

export const UndoButton: ToolbarButtonItem = {
  type: "button",
  component: HistoryBackToolbarButton,
  isAvailable: (editor) => !!editor.undoRedo,
};

export const UnorderedListButton: ToolbarButtonItem = {
  type: "button",
  component: UnorderedListToolbarButton,
  isAvailable: (editor) => !!editor.list,
};
