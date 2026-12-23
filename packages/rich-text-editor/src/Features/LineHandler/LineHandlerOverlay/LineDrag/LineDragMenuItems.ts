import type {
  ComponentAvailability,
  LineHandlerPublicPort,
  LineLocalNameAvailability,
} from "@rangex/editor/line-handler";

import type { UIOptions } from "#context";

import { accordionItemAttrs, lineFormats, lineLabels } from "../../../_Utilities";
import type { MenuItem } from "../_Utilities";

interface CreateLineFormatItemsParams {
  lineHandler: LineHandlerPublicPort;
  lineLocalNameAvailability: LineLocalNameAvailability;
}

/*
 * Returns an item for each line format available for the current line.
 */
const createLineFormatItems = ({
  lineHandler,
  lineLocalNameAvailability,
}: CreateLineFormatItemsParams): MenuItem[] => {
  const items: MenuItem[] = [];

  for (const { localName, label, icon } of lineFormats) {
    if (!lineLocalNameAvailability[localName]) {
      continue;
    }

    items.push({
      type: "button",
      label,
      icon,
      onClick: () => lineHandler.setLineLocalName(localName),
    });
  }

  return items;
};

interface CreateComponentItemsParams {
  lineHandler: LineHandlerPublicPort;
  uiOptions: UIOptions;
  componentAvailability: ComponentAvailability;
}

/*
 * Returns an item for each component the current line can be converted to.
 */
const createComponentItems = ({
  lineHandler,
  uiOptions,
  componentAvailability,
}: CreateComponentItemsParams): MenuItem[] => {
  const items: MenuItem[] = [];

  if (componentAvailability["accordion-item"]) {
    items.push({
      type: "button",
      label: lineLabels["accordion-item"],
      icon: "CaretCircleRight",
      onClick: () =>
        lineHandler.convertToComponent({
          name: "accordion-item",
          attrs: accordionItemAttrs,
        }),
    });
  }

  if (componentAvailability["block-quote"]) {
    items.push({
      type: "button",
      label: lineLabels["block-quote"],
      icon: "BlockQuote",
      onClick: () => lineHandler.convertToComponent({ name: "block-quote" }),
    });
  }

  if (componentAvailability["code-block"]) {
    items.push({
      type: "button",
      label: lineLabels["code-block"],
      icon: "CodeBlock",
      onClick: () =>
        lineHandler.convertToComponent({
          name: "code-block",
          language: uiOptions.codeBlock?.defaultLanguage ?? null,
          theme: uiOptions.codeBlock?.defaultTheme ?? null,
        }),
    });
  }

  if (componentAvailability.list) {
    items.push({
      type: "button",
      label: lineLabels.list,
      icon: "ListBullets",
      onClick: () => lineHandler.convertToComponent({ name: "list", localName: "ul" }),
    });
  }

  if (componentAvailability["todo-list"]) {
    items.push({
      type: "button",
      label: lineLabels["todo-list"],
      icon: "ListChecks",
      onClick: () => lineHandler.convertToComponent({ name: "todo-list" }),
    });
  }

  return items;
};

interface CreateTurnIntoItemsParams
  extends CreateLineFormatItemsParams, CreateComponentItemsParams {}

/*
 * Returns the "Turn into" submenu's items: the line formats and the components, with a separator between them. Empty
 * when nothing is available for the current line.
 */
const createTurnIntoItems = ({
  lineHandler,
  uiOptions,
  componentAvailability,
  lineLocalNameAvailability,
}: CreateTurnIntoItemsParams): MenuItem[] => {
  const lineFormatItems = createLineFormatItems({ lineHandler, lineLocalNameAvailability });
  const componentItems = createComponentItems({ lineHandler, uiOptions, componentAvailability });

  if (!lineFormatItems.length || !componentItems.length) {
    return [...lineFormatItems, ...componentItems];
  }

  return [...lineFormatItems, { type: "separator" }, ...componentItems];
};

export interface CreateLineDragMenuItemsParams {
  lineHandler: LineHandlerPublicPort;
  uiOptions: UIOptions;
  componentAvailability: ComponentAvailability;
  lineLocalNameAvailability: LineLocalNameAvailability;
  canRemove: boolean;
  canDuplicate: boolean;
  canUnwrap: boolean;
}

export const createLineDragMenuItems = ({
  lineHandler,
  uiOptions,
  componentAvailability,
  lineLocalNameAvailability,
  canRemove,
  canDuplicate,
  canUnwrap,
}: CreateLineDragMenuItemsParams): MenuItem[] => {
  const items: MenuItem[] = [];

  const turnIntoItems = createTurnIntoItems({
    lineHandler,
    uiOptions,
    componentAvailability,
    lineLocalNameAvailability,
  });

  if (turnIntoItems.length) {
    items.push({
      type: "submenu",
      label: "Turn into",
      icon: "Swap",
      items: turnIntoItems,
    });
  }

  if (canUnwrap) {
    items.push({
      type: "button",
      label: "Unwrap",
      icon: "Export",
      onClick: () => lineHandler.unwrap(),
    });
  }

  if (canRemove) {
    items.push({
      type: "button",
      label: "Delete",
      icon: "Trash",
      onClick: () => lineHandler.remove(),
    });
  }

  if (canDuplicate) {
    items.push({
      type: "button",
      label: "Duplicate",
      icon: "Duplicate",
      onClick: () => lineHandler.duplicate(),
    });
  }

  return items;
};
