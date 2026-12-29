import {
  createAccordionItemOption,
  createBlockQuoteOption,
  createCheckboxListOption,
  createCodeBlockOption,
  createOrderedListOption,
  createSeparatorOption,
  createSourcePlaceholderOption,
  createTableOption,
  createUnorderedListOption,
} from "#features";

import type { ComponentDropdownEntry } from "../Toolbar-types";

export const AccordionItemEntry: ComponentDropdownEntry = {
  createOption: createAccordionItemOption,
  isAvailable: (editor) => !!editor.accordionItem,
};

export const BlockQuoteEntry: ComponentDropdownEntry = {
  createOption: createBlockQuoteOption,
  isAvailable: (editor) => !!editor.blockQuote,
};

export const CheckboxListEntry: ComponentDropdownEntry = {
  createOption: createCheckboxListOption,
  isAvailable: (editor) => !!editor.todoList,
};

export const CodeBlockEntry: ComponentDropdownEntry = {
  createOption: createCodeBlockOption,
  isAvailable: (editor) => !!editor.codeBlock,
};

export const OrderedListEntry: ComponentDropdownEntry = {
  createOption: createOrderedListOption,
  isAvailable: (editor) => !!editor.list,
};

export const SeparatorEntry: ComponentDropdownEntry = {
  createOption: createSeparatorOption,
  isAvailable: (editor) => !!editor.separator,
};

export const SourcePlaceholderEntry: ComponentDropdownEntry = {
  createOption: createSourcePlaceholderOption,
  isAvailable: (editor) => !!editor.sourcePlaceholder,
};

export const TableEntry: ComponentDropdownEntry = {
  createOption: createTableOption,
  isAvailable: (editor) => !!editor.table,
};

export const UnorderedListEntry: ComponentDropdownEntry = {
  createOption: createUnorderedListOption,
  isAvailable: (editor) => !!editor.list,
};
