import { createAccordionItemOption, createSeparatorOption } from "#features";

import type { ComponentDropdownEntry } from "../Toolbar-types";

export const AccordionItemEntry: ComponentDropdownEntry = {
  createOption: createAccordionItemOption,
  isAvailable: (editor) => !!editor.accordionItem,
};

export const SeparatorEntry: ComponentDropdownEntry = {
  createOption: createSeparatorOption,
  isAvailable: (editor) => !!editor.separator,
};
