import { type BlockComponent, detachedContextRole } from "@rangex/core";

import { insertAudio, validateAudioParams } from "#components/Audio";
import { insertEmbed, validateEmbedParams } from "#components/Embed";
import { insertImage, validateImageParams } from "#components/Image";
import { insertVideo, validateVideoParams } from "#components/Video";
import { componentsName } from "#constants";
import { watchComponents } from "#engine-links";
import { assertNever } from "#utilities";

import { handleLineRemove } from "../../_Utilities";
import { handleFileDrop } from "./HandleFileDrop";
import { isolateSlottedElementEvents } from "./IsolateSlottedElementEvents";
import type {
  FinalizeResolveParams,
  InsertSourceComponentParams,
  InsertSourceComponentResult,
  ValidateSourcePlacementParams,
  ValidateSourcePlacementResult,
  WatchSourcePlaceholderHandlesParams,
  WatchSourcePlaceholderHandlesResult,
} from "./WatchSourcePlaceholderHandles-types";

const getPlaceholderDetachedContext = (blockComponent: BlockComponent) => {
  const detachedContext = blockComponent.$$firstChild;

  if (
    detachedContext?.$$editorRole !== detachedContextRole ||
    !(detachedContext instanceof HTMLSlotElement)
  ) {
    throw new Error("SourcePlaceholder block's first child must be a DetachedContext.");
  }

  return detachedContext;
};

/*
 * Validates whether the source can be placed, by its component's validators. Returns every failed param's mismatch by the
 * param's name, or null when it's valid.
 */
const validateSourcePlacement = ({
  componentsStore,
  detail,
}: ValidateSourcePlacementParams): ValidateSourcePlacementResult => {
  if (detail.type === "image") {
    const imageFailed = validateImageParams({
      attrValidators: componentsStore.get(componentsName.image).attrValidators,
      attrs: detail.attrs,
      fileId: detail.fileId,
    });

    if (imageFailed) {
      return imageFailed;
    }

    return null;
  }

  if (detail.type === "video") {
    const videoFailed = validateVideoParams({
      attrValidators: componentsStore.get(componentsName.video).attrValidators,
      attrs: detail.attrs,
      fileId: detail.fileId,
    });

    if (videoFailed) {
      return videoFailed;
    }

    return null;
  }

  if (detail.type === "audio") {
    const audioFailed = validateAudioParams({
      attrValidators: componentsStore.get(componentsName.audio).attrValidators,
      attrs: detail.attrs,
      fileId: detail.fileId,
    });

    if (audioFailed) {
      return audioFailed;
    }

    return null;
  }

  if (detail.type === "embed") {
    const embedFailed = validateEmbedParams({
      attrValidators: componentsStore.get(componentsName.embed).attrValidators,
      attrs: detail.attrs,
    });

    if (embedFailed) {
      return embedFailed;
    }

    return null;
  }

  return assertNever(detail);
};

const insertSourceComponent = ({
  blockComponentPlacement,
  detail,
}: InsertSourceComponentParams): InsertSourceComponentResult => {
  if (detail.type === "image") {
    const { line: imageLine } = insertImage({
      blockComponentPlacement,
      attrs: detail.attrs,
      fileId: detail.fileId,
    });

    return imageLine;
  }

  if (detail.type === "video") {
    const { line: videoLine } = insertVideo({
      blockComponentPlacement,
      attrs: detail.attrs,
      fileId: detail.fileId,
    });

    return videoLine;
  }

  if (detail.type === "audio") {
    const { line: audioLine } = insertAudio({
      blockComponentPlacement,
      attrs: detail.attrs,
      fileId: detail.fileId,
    });

    return audioLine;
  }

  if (detail.type === "embed") {
    const { line: embedLine } = insertEmbed({ blockComponentPlacement, attrs: detail.attrs });

    return embedLine;
  }

  return assertNever(detail);
};

/*
 * Gives every source placeholder in the RootEditable a handle while it's there: creates its slotted element, assigned to
 * the placeholder's DetachedContext, and wires its events, its file drop, its resolve and its removal. A resolve replaces the placeholder with the
 * source if the editor has its component and its params are valid. All of them are removed when the placeholder
 * leaves. Returns a cleanup function.
 */
export const watchSourcePlaceholderHandles = ({
  componentsStore,
  configPort,
  editorAPI,
  blockComponentPlacement,
}: WatchSourcePlaceholderHandlesParams): WatchSourcePlaceholderHandlesResult => {
  const placeholderCleanups = new Map<BlockComponent, () => void>();

  /**
   * Removes the placeholder block via `removeNodesInRange`, then inserts the source's component at the now-collapsed
   * selection, placing the caret after it.
   */
  const finalizeResolve = ({ blockComponent, detail }: FinalizeResolveParams) => {
    const blockComponentLine = blockComponent.$$parentElement;

    if (!blockComponentLine) {
      return;
    }

    editorAPI.removeNodesInRange({
      fromNode: blockComponentLine,
      fromOffset: 0,
      toNode: blockComponentLine,
      toOffset: blockComponentLine.$$childNodes.length,
    });

    const snapshotTimeline = editorAPI.getSnapshotTimeline();

    snapshotTimeline.registerSnapshotBoundary();

    const sourceComponentLine = insertSourceComponent({ blockComponentPlacement, detail });

    snapshotTimeline.registerSnapshotBoundary();

    const selection = editorAPI.getEditorSelection();

    selection.setBoundaryPoints({
      fromNode: sourceComponentLine,
      fromOffset: sourceComponentLine.$$childNodes.length,
      toNode: sourceComponentLine,
      toOffset: sourceComponentLine.$$childNodes.length,
    });

    editorAPI.focus();
  };

  const attachPlaceholder = (component: BlockComponent) => {
    const configHandle = configPort.createHandle(component);

    const unsubscribeResolve = configHandle.onResolve((detail) => {
      if (!componentsStore.has(detail.type)) {
        console.warn(`The editor has no ${detail.type} component.`);
        return;
      }

      const mismatches = validateSourcePlacement({ componentsStore, detail });

      if (mismatches) {
        console.warn("watchSourcePlaceholderHandles: params are invalid.", mismatches);
        return;
      }

      finalizeResolve({ blockComponent: component, detail });
    });

    const removeCleanup = handleLineRemove({
      port: configHandle,
      editorAPI,
      getCurrentLine: () => {
        const line = component.$$parentElement;

        return line;
      },
    });

    const detachedContext = getPlaceholderDetachedContext(component);
    const slottedElement = configHandle.createSlottedElement();

    const eventIsolationCleanup = isolateSlottedElementEvents({ slottedElement });
    const fileDropCleanup = handleFileDrop({ configHandle, slottedElement });

    detachedContext.assign(slottedElement);

    placeholderCleanups.set(component, () => {
      eventIsolationCleanup();
      fileDropCleanup();
      detachedContext.assign();
      configHandle.removeSlottedElement();
      removeCleanup();
      unsubscribeResolve();
    });
  };

  const detachPlaceholder = (component: BlockComponent) => {
    const placeholderCleanup = placeholderCleanups.get(component);

    if (!placeholderCleanup) {
      throw new Error("SourcePlaceholder isn't tracked.");
    }

    placeholderCleanup();
    placeholderCleanups.delete(component);
  };

  const watchCleanup = watchComponents({
    editorAPI,
    componentName: componentsName.sourcePlaceholder,
    onAttach: (component) => {
      attachPlaceholder(component);
    },
    onDetach: (component) => {
      detachPlaceholder(component);
    },
  });

  return () => {
    watchCleanup();
  };
};
