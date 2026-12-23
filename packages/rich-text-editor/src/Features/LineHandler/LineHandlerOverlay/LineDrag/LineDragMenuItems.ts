import type { BlockContentLineLocalName } from "@rangex/editor";
import type {
  LineHandlerPublicPort,
  LineLocalNameAvailability,
  TurnIntoAvailability,
} from "@rangex/editor/line-handler";

import type { UIOptions } from "#context";
import type { IconName } from "#ui";

import { accordionItemAttrs } from "../../../_Utilities";
import type { MenuItem } from "../_Utilities";

interface LineFormat {
  localName: BlockContentLineLocalName;
  label: string;
  icon: IconName;
}

const lineFormats: LineFormat[] = [
  { localName: "p", label: "Text", icon: "Paragraph" },
  { localName: "h1", label: "Heading 1", icon: "TextHOne" },
  { localName: "h2", label: "Heading 2", icon: "TextHTwo" },
  { localName: "h3", label: "Heading 3", icon: "TextHThree" },
  { localName: "h4", label: "Heading 4", icon: "TextHFour" },
  { localName: "h5", label: "Heading 5", icon: "TextHFive" },
  { localName: "h6", label: "Heading 6", icon: "TextHSix" },
];

interface CreateTurnIntoItemsParams {
  lineHandler: LineHandlerPublicPort;
  uiOptions: UIOptions;
  turnIntoAvailability: TurnIntoAvailability;
  lineLocalNameAvailability: LineLocalNameAvailability;
}

/*
 * Returns the "Turn Into" submenu's items: the line formats, then the components. Only the ones
 * available for the current line are included, so the array can be empty.
 */
const createTurnIntoItems = ({
  lineHandler,
  uiOptions,
  turnIntoAvailability,
  lineLocalNameAvailability,
}: CreateTurnIntoItemsParams): MenuItem[] => {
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

  if (turnIntoAvailability["accordion-item"]) {
    items.push({
      type: "button",
      label: "Accordion Item",
      icon: "CaretCircleRight",
      onClick: () =>
        lineHandler.turnInto({
          name: "accordion-item",
          attrs: accordionItemAttrs,
        }),
    });
  }

  if (turnIntoAvailability["block-quote"]) {
    items.push({
      type: "button",
      label: "Blockquote",
      icon: "BlockQuote",
      onClick: () => lineHandler.turnInto({ name: "block-quote" }),
    });
  }

  if (turnIntoAvailability["code-block"]) {
    items.push({
      type: "button",
      label: "Codeblock",
      icon: "CodeBlock",
      onClick: () =>
        lineHandler.turnInto({
          name: "code-block",
          language: uiOptions.codeBlock?.defaultLanguage ?? null,
          theme: uiOptions.codeBlock?.defaultTheme ?? null,
        }),
    });
  }

  if (turnIntoAvailability.list) {
    items.push({
      type: "button",
      label: "List",
      icon: "ListBullets",
      onClick: () => lineHandler.turnInto({ name: "list", localName: "ul" }),
    });
  }

  if (turnIntoAvailability["todo-list"]) {
    items.push({
      type: "button",
      label: "Todo List",
      icon: "ListChecks",
      onClick: () => lineHandler.turnInto({ name: "todo-list" }),
    });
  }

  return items;
};

export interface CreateLineDragMenuItemsParams {
  lineHandler: LineHandlerPublicPort;
  uiOptions: UIOptions;
  turnIntoAvailability: TurnIntoAvailability;
  lineLocalNameAvailability: LineLocalNameAvailability;
  canRemove: boolean;
  canDuplicate: boolean;
  canUnwrap: boolean;
}

export const createLineDragMenuItems = ({
  lineHandler,
  uiOptions,
  turnIntoAvailability,
  lineLocalNameAvailability,
  canRemove,
  canDuplicate,
  canUnwrap,
}: CreateLineDragMenuItemsParams): MenuItem[] => {
  const items: MenuItem[] = [];

  const turnIntoItems = createTurnIntoItems({
    lineHandler,
    uiOptions,
    turnIntoAvailability,
    lineLocalNameAvailability,
  });

  if (turnIntoItems.length) {
    items.push({
      type: "submenu",
      label: "Turn Into",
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
