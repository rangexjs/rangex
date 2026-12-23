import {
  beamTextRole,
  blockComponentLineRole,
  blockComponentRole,
  blockComponentRoleSelector,
  contentLineRole,
  createBeamText,
  createContentLine,
} from "@rangex/core";

import {
  createAccordionItem,
  validateAccordionItemParams,
  wrapAccordionItem,
} from "#components/AccordionItem";
import { createBlockQuote, wrapBlockQuote } from "#components/BlockQuote";
import { createCodeBlock, validateCodeBlockParams, wrapCodeBlock } from "#components/CodeBlock";
import { createList, wrapList } from "#components/List";
import { createTodoList, wrapTodoList } from "#components/TodoList";
import { type BlockComponentName, componentsName } from "#constants";
import { assertNever } from "#utilities";

import type {
  CreateBlockComponentParams,
  CreateBlockComponentResult,
  HandleTurnIntoParams,
  ReplaceBlockComponentLineParams,
  ShouldSkipFirstLineParams,
  ShouldSkipFirstLineResult,
  TurnLineIntoParams,
  ValidateTurnIntoPlacementParams,
  ValidateTurnIntoPlacementResult,
  WrapContentLineParams,
} from "./HandleTurnInto-types";

/*
 * Builds the chosen component holding the given Lines.
 */
const createBlockComponent = (params: CreateBlockComponentParams): CreateBlockComponentResult => {
  const { childNodes } = params;

  if (params.name === componentsName.accordionItem) {
    const accordionItemLine = createAccordionItem({ attrs: params.attrs, childNodes });

    return accordionItemLine;
  }

  if (params.name === componentsName.blockQuote) {
    const blockQuoteLine = createBlockQuote({ childNodes });

    return blockQuoteLine;
  }

  if (params.name === componentsName.codeBlock) {
    const codeBlockLine = createCodeBlock({
      language: params.language,
      theme: params.theme,
      childNodes,
    });

    return codeBlockLine;
  }

  if (params.name === componentsName.list) {
    const listLine = createList({ localName: params.localName, childNodes });

    return listLine;
  }

  if (params.name === componentsName.todoList) {
    const todoListLine = createTodoList({ childNodes });

    return todoListLine;
  }

  return assertNever(params);
};

/*
 * Wraps a plain ContentLine into the newly chosen component.
 */
const wrapContentLine = ({
  blockComponentPlacement,
  contentLine,
  turnIntoParams,
}: WrapContentLineParams) => {
  if (turnIntoParams.name === componentsName.accordionItem) {
    wrapAccordionItem({
      blockComponentPlacement,
      attrs: turnIntoParams.attrs,
      fromNode: contentLine,
      fromOffset: 0,
      toNode: contentLine,
      toOffset: 0,
    });
    return;
  }

  if (turnIntoParams.name === componentsName.blockQuote) {
    wrapBlockQuote({
      blockComponentPlacement,
      fromNode: contentLine,
      fromOffset: 0,
      toNode: contentLine,
      toOffset: 0,
    });
    return;
  }

  if (turnIntoParams.name === componentsName.codeBlock) {
    wrapCodeBlock({
      blockComponentPlacement,
      language: turnIntoParams.language,
      theme: turnIntoParams.theme,
      fromNode: contentLine,
      fromOffset: 0,
      toNode: contentLine,
      toOffset: 0,
    });
    return;
  }

  if (turnIntoParams.name === componentsName.list) {
    wrapList({
      blockComponentPlacement,
      localName: turnIntoParams.localName,
      fromNode: contentLine,
      fromOffset: 0,
      toNode: contentLine,
      toOffset: 0,
    });
    return;
  }

  if (turnIntoParams.name === componentsName.todoList) {
    wrapTodoList({
      blockComponentPlacement,
      fromNode: contentLine,
      fromOffset: 0,
      toNode: contentLine,
      toOffset: 0,
    });
    return;
  }

  return assertNever(turnIntoParams);
};

/*
 * Whether the first extracted Line should be dropped instead of carried into the new component.
 * Components with more than one editable layer (e.g. an accordion item's summary above its
 * body) extract that extra layer's Line first; when it's empty, carrying it over would leave a
 * blank leading Line in the new component.
 */
const shouldSkipFirstLine = ({
  componentName,
  extractedLines,
}: ShouldSkipFirstLineParams): ShouldSkipFirstLineResult => {
  const componentsWithSkippableFirstLine: BlockComponentName[] = [componentsName.accordionItem];

  const isSkippable = componentsWithSkippableFirstLine.some((name) => name === componentName);

  if (!isSkippable) {
    return false;
  }

  const firstLine = extractedLines.at(0);

  if (firstLine?.$$editorRole !== contentLineRole) {
    return false;
  }

  const isEmpty = firstLine.$$firstChild?.$$editorRole === beamTextRole;

  return isEmpty;
};

/*
 * Extracts every Line inside the BlockComponent and rebuilds them under the newly chosen
 * component. The first Line is dropped when shouldSkipFirstLine says so (e.g. an empty
 * accordion item summary), and a single blank paragraph is used as a fallback if the
 * extraction leaves nothing.
 */
const replaceBlockComponentLine = ({
  editorAPI,
  blockComponentLine,
  turnIntoParams,
}: ReplaceBlockComponentLineParams) => {
  const blockComponent = blockComponentLine.$$querySelector(blockComponentRoleSelector);

  if (blockComponent?.$$editorRole !== blockComponentRole) {
    throw new Error("BlockComponent's type is invalid.");
  }

  const { $$name } = blockComponent;

  editorAPI.replaceComponentTop(blockComponentLine, (extractedLines) => {
    const childNodes = [...extractedLines];

    const isFirstLineSkipped = shouldSkipFirstLine({
      componentName: $$name,
      extractedLines,
    });

    if (isFirstLineSkipped) {
      childNodes.shift();
    }

    if (!childNodes.length) {
      console.warn("TurnInto target has no Lines.");

      childNodes.push(
        createContentLine({
          localName: "p",
          childNodes: [createBeamText({})],
        }),
      );
    }

    const replacementLine = createBlockComponent({
      ...turnIntoParams,
      childNodes,
    });

    return replacementLine;
  });
};

/*
 * Whether the component can be turned into with the given params. Only an AccordionItem's attributes and a CodeBlock's
 * language and theme have to be checked.
 */
const validateTurnIntoPlacement = ({
  componentsStore,
  turnIntoParams,
}: ValidateTurnIntoPlacementParams): ValidateTurnIntoPlacementResult => {
  if (turnIntoParams.name === componentsName.codeBlock) {
    const { language, theme } = turnIntoParams;

    const mismatches = validateCodeBlockParams({ language, theme });

    if (mismatches) {
      console.warn("handleTurnInto: CodeBlock's params are invalid.", mismatches);
      return false;
    }

    return true;
  }

  if (turnIntoParams.name === componentsName.accordionItem) {
    const mismatches = validateAccordionItemParams({
      attrValidators: componentsStore.get(componentsName.accordionItem).attrValidators,
      attrs: turnIntoParams.attrs,
    });

    if (mismatches) {
      console.warn("handleTurnInto: AccordionItem's params are invalid.", mismatches);
      return false;
    }

    return true;
  }

  return true;
};

const turnLineInto = ({
  editorAPI,
  blockComponentPlacement,
  line,
  turnIntoParams,
}: TurnLineIntoParams) => {
  if (line.$$editorRole === contentLineRole) {
    wrapContentLine({
      blockComponentPlacement,
      contentLine: line,
      turnIntoParams,
    });
    return;
  }

  if (line.$$editorRole === blockComponentLineRole) {
    replaceBlockComponentLine({
      editorAPI,
      blockComponentLine: line,
      turnIntoParams,
    });
    return;
  }

  return assertNever(line);
};

/*
 * Turns the current line into the chosen component, keeping its content: a ContentLine is
 * wrapped into it, while a BlockComponentLine has its component replaced by it.
 */
export const handleTurnInto = ({
  componentsStore,
  configPort,
  editorAPI,
  blockComponentPlacement,
  getCurrentLine,
}: HandleTurnIntoParams) => {
  const snapshotTimeline = editorAPI.getSnapshotTimeline();

  const unsubscribe = configPort.onTurnInto((turnIntoParams) => {
    const currentLine = getCurrentLine();

    if (!currentLine) {
      return;
    }

    const isValid = validateTurnIntoPlacement({ componentsStore, turnIntoParams });

    if (!isValid) {
      return;
    }

    snapshotTimeline.syncCurrentSnapshotSelection();

    turnLineInto({
      editorAPI,
      blockComponentPlacement,
      line: currentLine,
      turnIntoParams,
    });

    snapshotTimeline.registerSnapshotBoundary();

    editorAPI.focus();
  });

  return () => {
    unsubscribe();
  };
};
