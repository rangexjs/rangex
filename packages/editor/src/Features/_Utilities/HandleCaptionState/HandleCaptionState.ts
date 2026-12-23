import {
  getSourceCaption,
  getSourceComponentParts,
  setSourceCaptionEnabled,
  setSourceCaptionPosition,
} from "#components/_Utilities";
import { createEmitter } from "#utilities";

import type { HandleCaptionStateParams } from "./HandleCaptionState-types";

/*
 * Binds a handle's caption state to its source component's figure: recomputed whenever the
 * figure's children change (e.g. by undo/redo). Applies the caption toggle and position set on the handle to the figure,
 * registering a snapshot boundary after each change. The source element is found by its localName (e.g. `img`).
 * Returns a cleanup function.
 */
export const handleCaptionState = ({
  configPort,
  component,
  editorAPI,
  localName,
}: HandleCaptionStateParams) => {
  const { figure, sourceElement } = getSourceComponentParts({
    blockComponent: component,
    localName,
  });

  const getCaption = () => {
    const caption = getSourceCaption({ figure, sourceElement });

    return caption;
  };

  const captionChangeEmitter = createEmitter<() => void>();

  const observer = new MutationObserver(() => {
    captionChangeEmitter.emit();
  });

  observer.observe(figure, { childList: true });

  const captionEnabledCleanup = configPort.bindCaptionEnabled({
    compute: () => {
      const { captionEnabled } = getCaption();

      return captionEnabled;
    },
    sources: [captionChangeEmitter],
  });

  const captionPositionCleanup = configPort.bindCaptionPosition({
    compute: () => {
      const { captionPosition } = getCaption();

      return captionPosition;
    },
    sources: [captionChangeEmitter],
  });

  const unsubscribeSetCaptionEnabled = configPort.onSetCaptionEnabled((enabled) => {
    const { captionPosition } = getCaption();

    const snapshotTimeline = editorAPI.getSnapshotTimeline();

    snapshotTimeline.syncCurrentSnapshotSelection();

    setSourceCaptionEnabled({ figure, enabled, position: captionPosition });

    snapshotTimeline.registerSnapshotBoundary();
  });

  const unsubscribeSetCaptionPosition = configPort.onSetCaptionPosition((position) => {
    const snapshotTimeline = editorAPI.getSnapshotTimeline();

    snapshotTimeline.syncCurrentSnapshotSelection();

    setSourceCaptionPosition({ figure, sourceElement, position });

    snapshotTimeline.registerSnapshotBoundary();
  });

  return () => {
    unsubscribeSetCaptionEnabled();
    unsubscribeSetCaptionPosition();
    captionEnabledCleanup();
    captionPositionCleanup();
    observer.disconnect();
  };
};
