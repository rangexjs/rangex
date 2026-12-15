import { editorSelectionChangeEventType } from "@rangex/core";

import { createDerivedState, createEmitter, type DerivedStateSource } from "#utilities";

import type {
  CreateEditorStoreParams,
  CreateEditorStoreResult,
  CreateSelectionStateParams,
  CreateSelectionStateResult,
  CreateStructureChangeParams,
  CreateStructureChangeResult,
  SelectionBoundaryPoints,
  SelectionState,
} from "./EditorStore-types";

/*
 * Creates the selection state: get returns the editor selection's boundary points, subscribe notifies when they change.
 */
const createSelectionState = ({
  editorAPI,
  scheduler,
}: CreateSelectionStateParams): CreateSelectionStateResult => {
  const editorSelection = editorAPI.getEditorSelection();

  const getSelectionBoundaryPoints = (): SelectionBoundaryPoints => {
    const { fromText, fromOffset, toText, toOffset } = editorSelection.getBoundaryPoints();

    return { fromText, fromOffset, toText, toOffset };
  };

  const selectionChangeSource: DerivedStateSource = {
    subscribe(callback) {
      const unsubscribe = editorAPI.subscribeEditorEvent({
        type: editorSelectionChangeEventType,
        callback: () => {
          callback();
        },
      });

      return unsubscribe;
    },
  };

  const selectionState = createDerivedState({
    initialState: getSelectionBoundaryPoints(),
    scheduler,
  });

  const selectionCleanup = selectionState.bind({
    compute: () => {
      const selectionBoundaryPoints = getSelectionBoundaryPoints();

      return selectionBoundaryPoints;
    },
    sources: [selectionChangeSource],
  });

  const selection: SelectionState = {
    get() {
      const selectionBoundaryPoints = selectionState.get();

      return selectionBoundaryPoints;
    },

    subscribe(callback) {
      const unsubscribe = selectionState.subscribe(() => {
        callback();
      });

      return unsubscribe;
    },
  };

  return {
    selection,
    cleanup: () => {
      selectionCleanup();
    },
  };
};

/*
 * Creates the structure change source: it notifies on every structural change under the RootEditable.
 */
const createStructureChange = ({
  editorAPI,
}: CreateStructureChangeParams): CreateStructureChangeResult => {
  const structureChangeEmitter = createEmitter<() => void>();

  const structureObserver = new MutationObserver(() => {
    structureChangeEmitter.emit();
  });

  structureObserver.observe(editorAPI.rootEditable, { childList: true, subtree: true });

  return {
    structureChange: structureChangeEmitter,
    cleanup: () => {
      structureObserver.disconnect();
    },
  };
};

/*
 * Creates the editor's shared states, derived from the editor itself, for every Adapter and Feature to read: selection
 * holds the editor selection's boundary points and notifies when they change, structureChange notifies on every
 * structural change under the RootEditable. Returns them with a cleanup function.
 */
export const createEditorStore = ({
  editorAPI,
  scheduler,
}: CreateEditorStoreParams): CreateEditorStoreResult => {
  const { selection, cleanup: selectionCleanup } = createSelectionState({ editorAPI, scheduler });
  const { structureChange, cleanup: structureChangeCleanup } = createStructureChange({ editorAPI });

  const editorStore: CreateEditorStoreResult = {
    get selection() {
      return selection;
    },

    get structureChange() {
      return structureChange;
    },

    cleanup() {
      selectionCleanup();
      structureChangeCleanup();
    },
  };

  return editorStore;
};
