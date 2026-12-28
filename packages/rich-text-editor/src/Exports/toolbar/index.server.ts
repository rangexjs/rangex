import type { Toolbar } from "#toolbar";

import { serverComponentDropdownEntry, serverToolbarButton } from "../../ServerStubs";

export const AccordionItemEntry = serverComponentDropdownEntry;
export const BackgroundColorButton = serverToolbarButton;
export const BlockQuoteButton = serverToolbarButton;
export const BlockQuoteEntry = serverComponentDropdownEntry;
export const BoldButton = serverToolbarButton;
export const CheckboxListButton = serverToolbarButton;
export const CheckboxListEntry = serverComponentDropdownEntry;
export const CodeBlockButton = serverToolbarButton;
export const CodeBlockEntry = serverComponentDropdownEntry;
export const CodeButton = serverToolbarButton;
export const ColorButton = serverToolbarButton;
export const FindReplaceButton = serverToolbarButton;
export const FontFamilyButton = serverToolbarButton;
export const FontSizeButton = serverToolbarButton;
export const IndentationButton = serverToolbarButton;
export const ItalicButton = serverToolbarButton;
export const LetterSpacingButton = serverToolbarButton;
export const LineHeightButton = serverToolbarButton;
export const LineLocalNameButton = serverToolbarButton;
export const LineSpacingButton = serverToolbarButton;
export const LinkButton = serverToolbarButton;
export const OrderedListButton = serverToolbarButton;
export const OrderedListEntry = serverComponentDropdownEntry;
export const ReadOnlyButton = serverToolbarButton;
export const RedoButton = serverToolbarButton;
export const RemoveFormatButton = serverToolbarButton;
export const SeparatorEntry = serverComponentDropdownEntry;
export const SourcePlaceholderButton = serverToolbarButton;
export const SourcePlaceholderEntry = serverComponentDropdownEntry;
export const StrikethroughButton = serverToolbarButton;
export const SubscriptButton = serverToolbarButton;
export const SuperscriptButton = serverToolbarButton;
export const SymbolsButton = serverToolbarButton;
export const TableButton = serverToolbarButton;
export const TemplateVariableButton = serverToolbarButton;
export const TextAlignButton = serverToolbarButton;
export const UnderlineButton = serverToolbarButton;
export const UndoButton = serverToolbarButton;
export const UnorderedListButton = serverToolbarButton;
export const UnorderedListEntry = serverComponentDropdownEntry;

export { componentDropdown } from "../../Toolbar/ComponentDropdown";
export { subToolbar } from "../../Toolbar/SubToolbar";

export const defaultToolbar: Toolbar = { wide: [], narrow: [] };
