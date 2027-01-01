import { createBlockComponentPlacement } from "#engine-links";
import { createEmitter } from "#utilities";

import { handleBlockLineDuplication, handleInsertRootLine, handleLineRemove } from "../_Utilities";
import type { ConfigureLineHandlerParams } from "./ConfigureLineHandler-types";
import { handleComponentConversion } from "./HandleComponentConversion";
import { handleDragMenuState } from "./HandleDragMenuState";
import { handleLineDragStart } from "./HandleLineDragStart";
import { handleLineLocalName } from "./HandleLineLocalName";
import { handleLineOverlay } from "./HandleLineOverlay";
import { handleLineUnwrap } from "./HandleLineUnwrap";

/*
 * Wires the line-handler drag handle to the engine: the overlay's current line, the drag menu's states,
 * drag start, component conversion, line format, unwrap, duplicate, and remove. Returns a cleanup
 * function that tears down all of it.
 */
export const configureLineHandler = ({
  componentsStore,
  configPort,
  editorAPI,
  editorStore,
}: ConfigureLineHandlerParams) => {
  const blockComponentPlacement = createBlockComponentPlacement({
    editorAPI,
    componentsStore,
  });

  const lineChangeEmitter = createEmitter<() => void>();

  const { getCurrentLine, cleanup: overlayCleanup } = handleLineOverlay({
    configPort,
    editorAPI,
    onLineChange: () => {
      lineChangeEmitter.emit();
    },
  });

  const dragMenuStateCleanup = handleDragMenuState({
    configPort,
    blockComponentPlacement,
    editorStore,
    getCurrentLine,
    lineChange: lineChangeEmitter,
  });

  const insertRootLineCleanup = handleInsertRootLine({
    port: configPort,
    editorAPI,
    getCurrentLine,
  });

  const dragStartCleanup = handleLineDragStart({
    configPort,
    editorAPI,
    getCurrentLine,
  });

  const componentConversionCleanup = handleComponentConversion({
    componentsStore,
    configPort,
    editorAPI,
    blockComponentPlacement,
    getCurrentLine,
  });

  const lineLocalNameCleanup = handleLineLocalName({
    configPort,
    editorAPI,
    getCurrentLine,
  });

  const lineUnwrapCleanup = handleLineUnwrap({
    configPort,
    editorAPI,
    getCurrentLine,
  });

  const duplicateCleanup = handleBlockLineDuplication({
    port: configPort,
    editorAPI,
    getBlockLine: getCurrentLine,
  });

  const removeCleanup = handleLineRemove({
    port: configPort,
    editorAPI,
    getCurrentLine,
  });

  return () => {
    dragMenuStateCleanup();
    overlayCleanup();
    insertRootLineCleanup();
    dragStartCleanup();
    componentConversionCleanup();
    lineLocalNameCleanup();
    lineUnwrapCleanup();
    duplicateCleanup();
    removeCleanup();
  };
};
