import { contentLineRole, createBeamText, createContentLine } from "@rangex/core";

import { canSetLineLocalName } from "../_Utilities";
import type {
  ChangeLineLocalNameParams,
  HandleLineLocalNameParams,
  ReplaceContentLineParams,
} from "./HandleLineLocalName-types";

/*
 * Replaces the ContentLine with one that has the given tag, moving its content and styles over. A temporary line takes
 * its place first, as the engine only accepts child nodes that aren't in the RootEditable.
 */
const replaceContentLine = ({ contentLine, localName }: ReplaceContentLineParams) => {
  const temporaryLine = createContentLine({
    localName: "p",
    childNodes: [createBeamText({})],
  });

  contentLine.$$replaceWith(temporaryLine);

  const createdContentLine = createContentLine({
    localName,
    customStorage: contentLine.$$customStorage,
    structuredStyle: contentLine.$$getStructuredStyle(),
    childNodes: contentLine.$$childNodes,
  });

  temporaryLine.$$replaceWith(createdContentLine);
};

/*
 * Changes the ContentLine's tag, keeping the selection where it was.
 */
const changeLineLocalName = ({ editorAPI, contentLine, localName }: ChangeLineLocalNameParams) => {
  const selection = editorAPI.getEditorSelection();

  const { fromText, fromOffset, toText, toOffset } = selection.getBoundaryPoints();

  replaceContentLine({ contentLine, localName });

  selection.setBoundaryPoints({
    fromNode: fromText,
    fromOffset,
    toNode: toText,
    toOffset,
  });
};

/*
 * Changes the current line's format (paragraph or heading). A no-op when the format isn't available for the line.
 * Returns a cleanup function.
 */
export const handleLineLocalName = ({
  configPort,
  editorAPI,
  getCurrentLine,
}: HandleLineLocalNameParams) => {
  const snapshotTimeline = editorAPI.getSnapshotTimeline();

  const unsubscribe = configPort.onSetLineLocalName((localName) => {
    const currentLine = getCurrentLine();

    if (currentLine?.$$editorRole !== contentLineRole) {
      return;
    }

    const canSet = canSetLineLocalName({ line: currentLine, localName });

    if (!canSet) {
      return;
    }

    snapshotTimeline.syncCurrentSnapshotSelection();

    changeLineLocalName({ editorAPI, contentLine: currentLine, localName });

    snapshotTimeline.registerSnapshotBoundary();

    editorAPI.focus();
  });

  return () => {
    unsubscribe();
  };
};
