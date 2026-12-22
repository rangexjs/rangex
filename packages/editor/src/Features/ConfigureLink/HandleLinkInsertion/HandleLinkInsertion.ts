import {
  contentLineRole,
  contentLineRoleSelector,
  createContentLine,
  type InlineComponent,
} from "@rangex/core";

import { createLink, normalizeLinkAttrs, validateLinkPlacement } from "#components/Link";
import { componentsName } from "#constants";
import { assertNever } from "#utilities";

import { getLinkPlacementMode } from "../_Utilities";
import type {
  HandleLinkInsertionParams,
  InsertAtCaretParams,
  SetSelectionToLinkEndParams,
  WrapWithLinkParams,
} from "./HandleLinkInsertion-types";

/*
 * Collapses the selection to the end of the link's content so the caret lands inside it.
 */
const setSelectionToLinkEnd = ({ link, selection }: SetSelectionToLinkEndParams) => {
  const contentLine = link.$$querySelector(contentLineRoleSelector);

  if (contentLine?.$$editorRole !== contentLineRole) {
    throw new Error("ContentLine's type is invalid.");
  }

  selection.setBoundaryPoints({
    fromNode: contentLine,
    fromOffset: contentLine.$$childNodes.length,
    toNode: contentLine,
    toOffset: contentLine.$$childNodes.length,
  });
};

/*
 * Creates a link at the collapsed caret, inserts it and opens its inline menu once it's attached.
 */
const insertAtCaret = ({ editorAPI, text, attrs, inlineMenuTriggers }: InsertAtCaretParams) => {
  const link = createLink({ text, attrs });

  const selection = editorAPI.getEditorSelection();

  const { fromText, fromOffset } = selection.getBoundaryPoints();

  editorAPI.insertNode({
    fromNode: fromText,
    fromOffset,
    lines: [createContentLine({ localName: "p", childNodes: [link] })],
    breakBeforeInsert: false,
  });

  setSelectionToLinkEnd({ link, selection });

  const snapshotTimeline = editorAPI.getSnapshotTimeline();

  snapshotTimeline.registerSnapshotBoundary();

  inlineMenuTriggers.openAfterInsertion(link);

  editorAPI.focus();
};

/*
 * Wraps each of the given wrappable segments with a link and opens the last one's inline menu once it's attached. A
 * single segment's content is replaced by the given text, several segments keep their own.
 */
const wrapWithLink = ({
  editorAPI,
  segments,
  text,
  attrs,
  inlineMenuTriggers,
}: WrapWithLinkParams) => {
  const selection = editorAPI.getEditorSelection();

  const isSingleSegment = segments.length === 1;

  let currentLink: InlineComponent | null = null;

  for (const segment of segments) {
    const { startText, startOffset, endText, endOffset } = segment.getBoundaryPoints();

    const segmentText = editorAPI.getPlainText({
      fromNode: startText,
      fromOffset: startOffset,
      toNode: endText,
      toOffset: endOffset,
    });

    const link = createLink({ text: isSingleSegment ? text : segmentText, attrs });

    currentLink = link;

    editorAPI.removeNodesInRange({
      fromNode: startText,
      fromOffset: startOffset,
      toNode: endText,
      toOffset: endOffset,
    });

    const updatedBoundaryPoints = selection.getBoundaryPoints();

    editorAPI.insertNode({
      fromNode: updatedBoundaryPoints.fromText,
      fromOffset: updatedBoundaryPoints.fromOffset,
      lines: [createContentLine({ localName: "p", childNodes: [link] })],
      breakBeforeInsert: false,
    });
  }

  if (!currentLink) {
    throw new Error("CurrentLink not supposed to be null.");
  }

  setSelectionToLinkEnd({ link: currentLink, selection });

  const snapshotTimeline = editorAPI.getSnapshotTimeline();

  snapshotTimeline.registerSnapshotBoundary();

  inlineMenuTriggers.openAfterInsertion(currentLink);

  editorAPI.focus();
};

/*
 * Handles link insertion requests, creating and inserting a link at the caret or wrapping the
 * current selection depending on the placement mode. Returns a cleanup function.
 */
export const handleLinkInsertion = ({
  configPort,
  editorAPI,
  componentLookup,
  attrValidators,
  inlineMenuTriggers,
}: HandleLinkInsertionParams) => {
  const unsubscribe = configPort.onInsert(({ displayText, attrs }) => {
    const selectionLink = componentLookup.closestBySelection({ components: [componentsName.link] });

    if (selectionLink) {
      console.warn("handleLinkInsertion: link is not supposed to be active.");
      return;
    }

    const mode = getLinkPlacementMode({ editorAPI });

    if (mode === null) {
      console.warn("handleLinkInsertion: selection can't take a link.");
      return;
    }

    const placementMismatch = validateLinkPlacement({
      attrValidators,
      attrs,
    });

    if (placementMismatch) {
      console.warn(placementMismatch);
      return;
    }

    const normalizedAttrs = normalizeLinkAttrs(attrs);

    const text = displayText || normalizedAttrs.anchor.href;

    if (mode.type === "insert") {
      insertAtCaret({
        editorAPI,
        text,
        attrs: normalizedAttrs,
        inlineMenuTriggers,
      });
      return;
    }

    if (mode.type === "wrap") {
      wrapWithLink({
        editorAPI,
        segments: mode.segments,
        text,
        attrs: normalizedAttrs,
        inlineMenuTriggers,
      });
      return;
    }

    assertNever(mode);
  });

  return () => {
    unsubscribe();
  };
};
