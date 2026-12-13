import {
  getSourceCaption,
  getSourceComponentParts,
  setSourceCaptionEnabled,
  setSourceCaptionPosition,
} from "#components/_Utilities";

import type { HandleCaptionStateParams } from "./HandleCaptionState-types";

/*
 * Keeps the port's caption state in sync with the current source component and applies caption toggle
 * and position changes to its figure, registering a snapshot boundary after each change.
 * The source element is found by its localName (e.g. `img`).
 */
export const handleCaptionState = ({ port, editorAPI, localName }: HandleCaptionStateParams) => {
  const unsubscribeCurrentComponentUpdate = port.onCurrentComponentUpdate((currentComponent) => {
    if (!currentComponent) {
      return;
    }

    const { figure, sourceElement } = getSourceComponentParts({
      blockComponent: currentComponent,
      localName,
    });

    port.updateCaption(getSourceCaption({ figure, sourceElement }));
  });

  const unsubscribeCaptionEnabledChange = port.onChangeCaptionEnabled((enabled) => {
    const { currentComponent } = port;

    if (!currentComponent) {
      return;
    }

    const { figure, sourceElement } = getSourceComponentParts({
      blockComponent: currentComponent,
      localName,
    });

    setSourceCaptionEnabled({ figure, enabled, position: port.captionPosition });
    port.updateCaption(getSourceCaption({ figure, sourceElement }));

    const snapshotTimeline = editorAPI.getSnapshotTimeline();

    snapshotTimeline.registerSnapshotBoundary();
  });

  const unsubscribeCaptionPositionChange = port.onChangeCaptionPosition((position) => {
    const { currentComponent } = port;

    if (!currentComponent) {
      return;
    }

    const { figure, sourceElement } = getSourceComponentParts({
      blockComponent: currentComponent,
      localName,
    });

    setSourceCaptionPosition({ figure, sourceElement, position });
    port.updateCaption(getSourceCaption({ figure, sourceElement }));

    const snapshotTimeline = editorAPI.getSnapshotTimeline();

    snapshotTimeline.registerSnapshotBoundary();
  });

  return () => {
    unsubscribeCurrentComponentUpdate();
    unsubscribeCaptionEnabledChange();
    unsubscribeCaptionPositionChange();
  };
};
