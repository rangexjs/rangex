import { createEmbed } from "#components/Embed";

import type { HandleEmbedInsertionParams } from "./HandleEmbedInsertion-types";

/*
 * Inserts a real embed block at the caret whenever source resolution reports a resolved embed
 * source, ignoring resolutions for other source types.
 */
export const handleEmbedInsertion = ({
  configPort,
  editorAPI,
  blockComponentPlacement,
}: HandleEmbedInsertionParams) => {
  const snapshotTimeline = editorAPI.getSnapshotTimeline();
  const selection = editorAPI.getEditorSelection();

  const unsubscribe = configPort.onSourceResolve((params) => {
    if (params.type !== "embed") {
      return;
    }

    const embed = createEmbed({ attrs: params.attrs });

    blockComponentPlacement.insertBySelection({
      lines: [embed],
      shouldReplaceContentLineIfEmpty: true,
    });

    snapshotTimeline.registerSnapshotBoundary();

    selection.setBoundaryPoints({
      fromNode: embed,
      fromOffset: embed.$$childNodes.length,
      toNode: embed,
      toOffset: embed.$$childNodes.length,
    });

    editorAPI.focus();
  });

  return () => {
    unsubscribe();
  };
};
