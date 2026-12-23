import {
  type BlockComponent,
  type BlockComponentLine,
  detachedContextRole,
  EditorRange,
} from "@rangex/core";

import type { SourcePlacementParams } from "#adapters/SourcePlaceholder";
import { createAudio } from "#components/Audio";
import { createEmbed } from "#components/Embed";
import { createImage } from "#components/Image";
import { createVideo } from "#components/Video";
import { componentsName } from "#constants";
import { watchComponents } from "#engine-links";
import { assertNever } from "#utilities";

import { handleLineRemove } from "../../_Utilities";
import { validateSource } from "../_Utilities";
import { handleFileDrop } from "./HandleFileDrop";
import { isolateSlottedElementEvents } from "./IsolateSlottedElementEvents";
import type {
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

const createSourceLine = (sourcePlacementParams: SourcePlacementParams): BlockComponentLine => {
  const [type, option] = sourcePlacementParams;

  if (type === "image") {
    const imageLine = createImage({ attrs: option.attrs, fileId: option.fileId });

    return imageLine;
  }

  if (type === "video") {
    const videoLine = createVideo({ attrs: option.attrs, fileId: option.fileId });

    return videoLine;
  }

  if (type === "audio") {
    const audioLine = createAudio({ attrs: option.attrs, fileId: option.fileId });

    return audioLine;
  }

  if (type === "embed") {
    const embedLine = createEmbed({ attrs: option.attrs });

    return embedLine;
  }

  return assertNever(type);
};

/*
 * Whether nothing on the page has the focus, including inside shadow roots.
 */
const isNothingFocused = () => {
  const { activeElement, body } = document;

  return !activeElement || activeElement === body;
};

/*
 * Replaces the placeholder's line with the source's and registers a snapshot boundary. The caret is placed after the
 * source if the user is still at the placeholder: it has the focus or an end of the selection, or nothing has the focus.
 * Otherwise the selection is left as it is. The editor is focused along with it, unless the focus is outside the editor.
 */
const replacePlaceholder = ({
  component,
  editorAPI,
  sourcePlacementParams,
}: ReplacePlaceholderParams) => {
  const placeholderLine = component.$$parentElement;

  if (!placeholderLine) {
    return;
  }

  const selection = editorAPI.getEditorSelection();
  const { fromText, fromOffset, toText, toOffset } = selection.getBoundaryPoints();

  const range = new EditorRange({ fromNode: fromText, fromOffset, toNode: toText, toOffset });

  const isStartSelected = range.isDescendant({
    container: placeholderLine,
    start: true,
    end: false,
  });
  const isEndSelected = range.isDescendant({ container: placeholderLine, start: false, end: true });
  const isSelected = isStartSelected || isEndSelected;

  const isEditorFocused = editorAPI.getIsFocused();
  const isPlaceholderFocused = component.matches(":focus-within");

  // A UI that hides its focused control (e.g. while it uploads) leaves nothing focused
  const isWaiting = isPlaceholderFocused || isNothingFocused();

  const sourceLine = createSourceLine(sourcePlacementParams);

  const snapshotTimeline = editorAPI.getSnapshotTimeline();

  snapshotTimeline.syncCurrentSnapshotSelection();

  placeholderLine.$$replaceWith(sourceLine);

  snapshotTimeline.registerSnapshotBoundary();

  if (!isSelected && !isWaiting) {
    return;
  }

  selection.setBoundaryPoints({
    fromNode: sourceLine,
    fromOffset: sourceLine.$$childNodes.length,
    toNode: sourceLine,
    toOffset: sourceLine.$$childNodes.length,
  });

  if (isWaiting || isEditorFocused) {
    editorAPI.focus();
  }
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
}: WatchSourcePlaceholderHandlesParams): WatchSourcePlaceholderHandlesResult => {
  const placeholderCleanups = new Map<BlockComponent, () => void>();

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

      replacePlaceholder({ component, editorAPI, sourcePlacementParams });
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
