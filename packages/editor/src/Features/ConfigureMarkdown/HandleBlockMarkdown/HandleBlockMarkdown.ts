import { createContentLine, createFormattableTexts, EditorRange } from "@rangex/core";

import { wrapBlockQuote } from "#components/BlockQuote";
import { validateCodeBlockParams, wrapCodeBlock } from "#components/CodeBlock";
import { wrapList } from "#components/List";
import { wrapTodoList } from "#components/TodoList";
import { componentsName } from "#constants";
import { getClosestScopedEditable } from "#engine-links";
import { assertNever } from "#utilities";

import { getLastListItemNestedEditable } from "../../_Utilities";
import { getLineMarkdownPrefix, isPrefixAtContentLineStart } from "../_Utilities";
import type {
  ApplyBlockMarkdownConversionParams,
  CanApplyBlockMarkdownConversionParams,
  ConvertToBlockQuoteParams,
  ConvertToCodeBlockParams,
  ConvertToListParams,
  ConvertToTodoListParams,
  HandleBlockMarkdownParams,
  HeadingLocalName,
  MatchBlockTriggerParams,
  MatchBlockTriggerResult,
  PlaceCaretAtEndParams,
} from "./HandleBlockMarkdown-types";

const matchBlockTrigger = ({
  configPort,
  prefix,
}: MatchBlockTriggerParams): MatchBlockTriggerResult => {
  if (/^#{1,6}$/.test(prefix)) {
    return {
      type: "heading",
      localName: `h${prefix.length}` as HeadingLocalName,
    };
  }

  if (/^[-*+]$/.test(prefix)) {
    return { type: "list", localName: "ul" };
  }

  if (/^1\.$/.test(prefix)) {
    return { type: "list", localName: "ol" };
  }

  if (/^\[ ?\]$/.test(prefix)) {
    return { type: "todoList" };
  }

  if (/^>$/.test(prefix)) {
    return { type: "blockQuote" };
  }

  const codeBlockMatch = /^```(\S*)$/.exec(prefix);

  if (codeBlockMatch) {
    const [, group = ""] = codeBlockMatch;

    const lowerCaseGroup = group.toLowerCase();

    const codeBlockTrigger = configPort.codeBlockTriggers.find(
      ({ trigger }) => trigger.toLowerCase() === lowerCaseGroup,
    );

    if (!codeBlockTrigger) {
      return null;
    }

    const { language, theme } = codeBlockTrigger;

    const mismatches = validateCodeBlockParams({ language, theme });

    if (mismatches) {
      console.warn("handleBlockMarkdown: CodeBlock's params are invalid.", mismatches);
      return null;
    }

    return { type: "codeBlock", language, theme };
  }

  return null;
};

const canApplyBlockMarkdownConversion = ({
  editorAPI,
  blockComponentPlacement,
  conversion,
}: CanApplyBlockMarkdownConversionParams) => {
  if (conversion.type === "heading") {
    const selection = editorAPI.getEditorSelection();

    const { fromText } = selection.getBoundaryPoints();

    const scopedEditable = getClosestScopedEditable({ fromNode: fromText });

    if (!scopedEditable) {
      throw new Error("ScopedEditable not supposed to be null.");
    }

    if (scopedEditable.$$display === "inline") {
      return false;
    }

    const { $$allowedContentLineLocalNames } = scopedEditable;

    if (!$$allowedContentLineLocalNames) {
      return true;
    }

    return $$allowedContentLineLocalNames.includes(conversion.localName);
  }

  if (conversion.type === "list") {
    return blockComponentPlacement.canWrapBySelection({
      scope: "current",
      allowedComponents: [componentsName.list],
    });
  }

  if (conversion.type === "todoList") {
    return blockComponentPlacement.canWrapBySelection({
      scope: "current",
      allowedComponents: [componentsName.todoList],
    });
  }

  if (conversion.type === "blockQuote") {
    return blockComponentPlacement.canWrapBySelection({
      scope: "current",
      allowedComponents: [componentsName.blockQuote],
    });
  }

  if (conversion.type === "codeBlock") {
    return blockComponentPlacement.canWrapBySelection({
      scope: "current",
      allowedComponents: [componentsName.codeBlock],
    });
  }

  return assertNever(conversion);
};

const placeCaretAtEnd = ({ editorAPI, nestedEditable }: PlaceCaretAtEndParams) => {
  const selection = editorAPI.getEditorSelection();

  selection.setBoundaryPoints({
    fromNode: nestedEditable,
    fromOffset: nestedEditable.$$childNodes.length,
    toNode: nestedEditable,
    toOffset: nestedEditable.$$childNodes.length,
  });
};

const convertToList = ({ editorAPI, blockComponentPlacement, localName }: ConvertToListParams) => {
  const selection = editorAPI.getEditorSelection();

  const { fromText, fromOffset, toText, toOffset } = selection.getBoundaryPoints();

  const { list } = wrapList({
    blockComponentPlacement,
    localName,
    fromNode: fromText,
    fromOffset,
    toNode: toText,
    toOffset,
  });

  const nestedEditable = getLastListItemNestedEditable({ list });

  placeCaretAtEnd({ editorAPI, nestedEditable });
};

const convertToTodoList = ({ editorAPI, blockComponentPlacement }: ConvertToTodoListParams) => {
  const selection = editorAPI.getEditorSelection();

  const { fromText, fromOffset, toText, toOffset } = selection.getBoundaryPoints();

  const { list } = wrapTodoList({
    blockComponentPlacement,
    fromNode: fromText,
    fromOffset,
    toNode: toText,
    toOffset,
  });

  const nestedEditable = getLastListItemNestedEditable({ list });

  placeCaretAtEnd({ editorAPI, nestedEditable });
};

const convertToCodeBlock = ({
  editorAPI,
  blockComponentPlacement,
  language,
  theme,
}: ConvertToCodeBlockParams) => {
  const selection = editorAPI.getEditorSelection();

  const { fromText, fromOffset, toText, toOffset } = selection.getBoundaryPoints();

  const { list } = wrapCodeBlock({
    blockComponentPlacement,
    language,
    theme,
    fromNode: fromText,
    fromOffset,
    toNode: toText,
    toOffset,
  });

  const nestedEditable = getLastListItemNestedEditable({ list });

  placeCaretAtEnd({ editorAPI, nestedEditable });
};

const convertToBlockQuote = ({ editorAPI, blockComponentPlacement }: ConvertToBlockQuoteParams) => {
  const selection = editorAPI.getEditorSelection();

  const { fromText, fromOffset, toText, toOffset } = selection.getBoundaryPoints();

  const { nestedEditable } = wrapBlockQuote({
    blockComponentPlacement,
    fromNode: fromText,
    fromOffset,
    toNode: toText,
    toOffset,
  });

  placeCaretAtEnd({ editorAPI, nestedEditable });
};

const applyBlockMarkdownConversion = ({
  editorAPI,
  blockComponentPlacement,
  conversion,
}: ApplyBlockMarkdownConversionParams) => {
  if (conversion.type === "heading") {
    editorAPI.updateSelectionStyles({ localName: conversion.localName });
    return;
  }

  if (conversion.type === "list") {
    convertToList({
      editorAPI,
      blockComponentPlacement,
      localName: conversion.localName,
    });
    return;
  }

  if (conversion.type === "todoList") {
    convertToTodoList({ editorAPI, blockComponentPlacement });
    return;
  }

  if (conversion.type === "blockQuote") {
    convertToBlockQuote({ editorAPI, blockComponentPlacement });
    return;
  }

  if (conversion.type === "codeBlock") {
    convertToCodeBlock({
      editorAPI,
      blockComponentPlacement,
      language: conversion.language,
      theme: conversion.theme,
    });
    return;
  }

  assertNever(conversion);
};

/*
 * Detects a completed block-level markdown trigger (e.g. "###", "-", "1.", "[]", ">", "```ts")
 * on the space keystroke that completes it, and converts the current line accordingly, letting
 * the keystroke insert natively first so a single undo can restore the literal text.
 */
export const handleBlockMarkdown = ({
  configPort,
  editorAPI,
  blockComponentPlacement,
}: HandleBlockMarkdownParams) => {
  const selection = editorAPI.getEditorSelection();

  const snapshotTimeline = editorAPI.getSnapshotTimeline();

  const unregister = editorAPI.registerEventInterceptor({
    type: "beforeinput",
    interceptor: (event) => {
      if (event.data !== " ") {
        return false;
      }

      const beforeTriggerBoundary = selection.getBoundaryPoints();

      const range = new EditorRange({
        fromNode: beforeTriggerBoundary.fromText,
        fromOffset: beforeTriggerBoundary.fromOffset,
        toNode: beforeTriggerBoundary.toText,
        toOffset: beforeTriggerBoundary.toOffset,
      });

      if (!range.isSinglePoint) {
        return false;
      }

      const { startText, startOffset } = range;

      const prefix = getLineMarkdownPrefix({
        editorAPI,
        fromText: startText,
        fromOffset: startOffset,
      });

      if (!prefix) {
        return false;
      }

      const conversion = matchBlockTrigger({
        configPort,
        prefix: prefix.data,
      });

      if (!conversion) {
        return false;
      }

      const isAtLineStart = isPrefixAtContentLineStart({ prefix });

      if (!isAtLineStart) {
        return false;
      }

      const canApply = canApplyBlockMarkdownConversion({
        editorAPI,
        blockComponentPlacement,
        conversion,
      });

      if (!canApply) {
        return false;
      }

      snapshotTimeline.syncCurrentSnapshotSelection();

      // Materialize the triggering keystroke so the full marker (e.g. "### ", "```ts ")
      // lands in the DOM before conversion — a single undo afterwards restores it.
      editorAPI.insertNode({
        fromNode: startText,
        fromOffset: startOffset,
        lines: [
          createContentLine({
            localName: "p",
            childNodes: [...createFormattableTexts({ data: event.data })],
          }),
        ],
        breakBeforeInsert: false,
      });

      // The insert above updated the text nodes — re-scan for the removal boundary.
      const afterTriggerBoundary = selection.getBoundaryPoints();

      const fullPrefix = getLineMarkdownPrefix({
        editorAPI,
        fromText: afterTriggerBoundary.fromText,
        fromOffset: afterTriggerBoundary.fromOffset,
      });

      if (!fullPrefix) {
        console.warn(
          "handleBlockMarkdown: could not re-locate the line prefix after inserting the trigger character.",
        );
        return true;
      }

      // Commit the completed marker as its own undo step before converting it.
      snapshotTimeline.registerSnapshotBoundary();
      editorAPI.flushEditorEvents();

      editorAPI.removeNodesInRange({
        fromNode: fullPrefix.toText,
        fromOffset: fullPrefix.toOffset,
        toNode: afterTriggerBoundary.fromText,
        toOffset: afterTriggerBoundary.fromOffset,
      });

      applyBlockMarkdownConversion({
        editorAPI,
        blockComponentPlacement,
        conversion,
      });

      snapshotTimeline.registerSnapshotBoundary();

      editorAPI.focus();

      return true;
    },
  });

  return () => {
    unregister();
  };
};
