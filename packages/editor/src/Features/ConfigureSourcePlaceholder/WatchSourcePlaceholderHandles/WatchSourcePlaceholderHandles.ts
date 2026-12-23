import { type BlockComponent, detachedContextRole } from "@rangex/core";

import { insertAudio } from "#components/Audio";
import { insertEmbed } from "#components/Embed";
import { insertImage } from "#components/Image";
import { insertVideo } from "#components/Video";
import { componentsName } from "#constants";
import { watchComponents } from "#engine-links";
import { assertNever } from "#utilities";

import { handleLineRemove } from "../../_Utilities";
import { validateSource } from "../_Utilities";
import { handleFileDrop } from "./HandleFileDrop";
import { isolateSlottedElementEvents } from "./IsolateSlottedElementEvents";
import type {
  InsertSourceComponentParams,
  InsertSourceComponentResult,
  ReplacePlaceholderParams,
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

const insertSourceComponent = ({
  blockComponentPlacement,
  sourcePlacementParams,
}: InsertSourceComponentParams): InsertSourceComponentResult => {
  const [type, option] = sourcePlacementParams;

  if (type === "image") {
    const { line: imageLine } = insertImage({
      blockComponentPlacement,
      attrs: option.attrs,
      fileId: option.fileId,
    });

    return imageLine;
  }

  if (type === "video") {
    const { line: videoLine } = insertVideo({
      blockComponentPlacement,
      attrs: option.attrs,
      fileId: option.fileId,
    });

    return videoLine;
  }

  if (type === "audio") {
    const { line: audioLine } = insertAudio({
      blockComponentPlacement,
      attrs: option.attrs,
      fileId: option.fileId,
    });

    return audioLine;
  }

  if (type === "embed") {
    const { line: embedLine } = insertEmbed({ blockComponentPlacement, attrs: option.attrs });

    return embedLine;
  }

  return assertNever(type);
};

/*
 * Gives every source placeholder in the RootEditable a handle while it's there: creates its slotted element, assigned to
 * the placeholder's DetachedContext, and wires its events, its file drop, its source insertion and its removal. A source
 * replaces the placeholder if the editor has its component and its params are valid. All of them are removed when the
 * placeholder leaves. Returns a cleanup function.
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
  const replacePlaceholder = ({
    blockComponent,
    sourcePlacementParams,
  }: ReplacePlaceholderParams) => {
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

    const sourceComponentLine = insertSourceComponent({
      blockComponentPlacement,
      sourcePlacementParams,
    });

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

    const unsubscribeInsertSource = configHandle.onInsertSource((sourcePlacementParams) => {
      const [type] = sourcePlacementParams;

      if (!componentsStore.has(type)) {
        console.warn(`The editor has no ${type} component.`);
        return;
      }

      const mismatches = validateSource({ componentsStore, sourcePlacementParams });

      if (mismatches) {
        console.warn("watchSourcePlaceholderHandles: params are invalid.", mismatches);
        return;
      }

      replacePlaceholder({ blockComponent: component, sourcePlacementParams });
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
      unsubscribeInsertSource();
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
