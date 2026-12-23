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
  ConvertLineToComponentParams,
  CreateBlockComponentParams,
  CreateBlockComponentResult,
  HandleComponentConversionParams,
  ReplaceBlockComponentLineParams,
  ShouldSkipFirstLineParams,
  ShouldSkipFirstLineResult,
  ValidateComponentConversionParams,
  ValidateComponentConversionResult,
  WrapContentLineParams,
} from "./HandleComponentConversion-types";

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
  conversionParams,
}: WrapContentLineParams) => {
  if (conversionParams.name === componentsName.accordionItem) {
    wrapAccordionItem({
      blockComponentPlacement,
      attrs: conversionParams.attrs,
      fromNode: contentLine,
      fromOffset: 0,
      toNode: contentLine,
      toOffset: 0,
    });
    return;
  }

  if (conversionParams.name === componentsName.blockQuote) {
    wrapBlockQuote({
      blockComponentPlacement,
      fromNode: contentLine,
      fromOffset: 0,
      toNode: contentLine,
      toOffset: 0,
    });
    return;
  }

  if (conversionParams.name === componentsName.codeBlock) {
    wrapCodeBlock({
      blockComponentPlacement,
      language: conversionParams.language,
      theme: conversionParams.theme,
      fromNode: contentLine,
      fromOffset: 0,
      toNode: contentLine,
      toOffset: 0,
    });
    return;
  }

  if (conversionParams.name === componentsName.list) {
    wrapList({
      blockComponentPlacement,
      localName: conversionParams.localName,
      fromNode: contentLine,
      fromOffset: 0,
      toNode: contentLine,
      toOffset: 0,
    });
    return;
  }

  if (conversionParams.name === componentsName.todoList) {
    wrapTodoList({
      blockComponentPlacement,
      fromNode: contentLine,
      fromOffset: 0,
      toNode: contentLine,
      toOffset: 0,
    });
    return;
  }

  return assertNever(conversionParams);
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
  conversionParams,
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
      console.warn("handleComponentConversion: the component has no Lines.");

      childNodes.push(
        createContentLine({
          localName: "p",
          childNodes: [createBeamText({})],
        }),
      );
    }

    const replacementLine = createBlockComponent({
      ...conversionParams,
      childNodes,
    });

    return replacementLine;
  });
};

/*
 * Whether a line can be converted to the component with the given params. Only an AccordionItem's attributes and a
 * CodeBlock's language and theme have to be checked.
 */
const validateComponentConversion = ({
  componentsStore,
  conversionParams,
}: ValidateComponentConversionParams): ValidateComponentConversionResult => {
  if (conversionParams.name === componentsName.codeBlock) {
    const { language, theme } = conversionParams;

    const mismatches = validateCodeBlockParams({ language, theme });

    if (mismatches) {
      console.warn("handleComponentConversion: CodeBlock's params are invalid.", mismatches);
      return false;
    }

    return true;
  }

  if (conversionParams.name === componentsName.accordionItem) {
    const mismatches = validateAccordionItemParams({
      attrValidators: componentsStore.get(componentsName.accordionItem).attrValidators,
      attrs: conversionParams.attrs,
    });

    if (mismatches) {
      console.warn("handleComponentConversion: AccordionItem's params are invalid.", mismatches);
      return false;
    }

    return true;
  }

  return true;
};

const convertLineToComponent = ({
  editorAPI,
  blockComponentPlacement,
  line,
  conversionParams,
}: ConvertLineToComponentParams) => {
  if (line.$$editorRole === contentLineRole) {
    wrapContentLine({
      blockComponentPlacement,
      contentLine: line,
      conversionParams,
    });
    return;
  }

  if (line.$$editorRole === blockComponentLineRole) {
    replaceBlockComponentLine({
      editorAPI,
      blockComponentLine: line,
      conversionParams,
    });
    return;
  }

  return assertNever(line);
};

/*
 * Converts the current line to the chosen component, keeping its content: a ContentLine is
 * wrapped into it, while a BlockComponentLine has its component replaced by it.
 */
export const handleComponentConversion = ({
  componentsStore,
  configPort,
  editorAPI,
  blockComponentPlacement,
  getCurrentLine,
}: HandleComponentConversionParams) => {
  const snapshotTimeline = editorAPI.getSnapshotTimeline();

  const unsubscribe = configPort.onConvertToComponent((conversionParams) => {
    const currentLine = getCurrentLine();

    if (!currentLine) {
      return;
    }

    const isValid = validateComponentConversion({ componentsStore, conversionParams });

    if (!isValid) {
      return;
    }

    snapshotTimeline.syncCurrentSnapshotSelection();

    convertLineToComponent({
      editorAPI,
      blockComponentPlacement,
      line: currentLine,
      conversionParams,
    });

    snapshotTimeline.registerSnapshotBoundary();

    editorAPI.focus();
  });

  return () => {
    unsubscribe();
  };
};
