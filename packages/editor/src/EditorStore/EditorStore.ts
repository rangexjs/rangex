import {
  contentChangeEventType,
  editorSelectionChangeEventType,
  snapshotIndexChangeEventType,
  tableSelectionChangeEventType,
} from "@rangex/core";

import { createDerivedState, createEmitter, type DerivedStateSource } from "#utilities";

import type {
  CreateContentChangeParams,
  CreateEditorStoreParams,
  CreateEditorStoreResult,
  CreateSelectionStateParams,
  CreateSelectionStateResult,
  CreateSnapshotIndexParams,
  CreateStructureChangeParams,
  CreateStructureChangeResult,
  CreateTableSelectionParams,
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
 * Creates the table selection source: it notifies whenever a table's multi-cell selection changes.
 */
const createTableSelection = ({ editorAPI }: CreateTableSelectionParams): DerivedStateSource => {
  const tableSelection: DerivedStateSource = {
    subscribe(callback) {
      const unsubscribe = editorAPI.subscribeEditorEvent({
        type: tableSelectionChangeEventType,
        callback: () => {
          callback();
        },
      });

      return unsubscribe;
    },
  };

  return tableSelection;
};

/*
 * Creates the snapshot index source: it notifies whenever the snapshot index changes, on every registered snapshot and
 * on undo/redo.
 */
const createSnapshotIndex = ({ editorAPI }: CreateSnapshotIndexParams): DerivedStateSource => {
  const snapshotIndex: DerivedStateSource = {
    subscribe(callback) {
      const unsubscribe = editorAPI.subscribeEditorEvent({
        type: snapshotIndexChangeEventType,
        callback: () => {
          callback();
        },
      });

      return unsubscribe;
    },
  };

  return snapshotIndex;
};

/*
 * Creates the content change source: it notifies whenever the editor's content changes, text edits included.
 */
const createContentChange = ({ editorAPI }: CreateContentChangeParams): DerivedStateSource => {
  const contentChange: DerivedStateSource = {
    subscribe(callback) {
      const unsubscribe = editorAPI.subscribeEditorEvent({
        type: contentChangeEventType,
        callback: () => {
          callback();
        },
      });

      return unsubscribe;
    },
  };

  return contentChange;
};

/*
 * Creates the editor's shared states, derived from the editor itself, for every Adapter and Feature to read: selection
 * holds the editor selection's boundary points and notifies when they change, structureChange notifies on every
 * structural change under the RootEditable, contentChange on every content change (text edits included),
 * tableSelection on every change of a table's multi-cell selection and snapshotIndex on every snapshot index change. Returns them with a cleanup function.
 */
export const createEditorStore = ({
  editorAPI,
  scheduler,
}: CreateEditorStoreParams): CreateEditorStoreResult => {
  const { selection, cleanup: selectionCleanup } = createSelectionState({ editorAPI, scheduler });
  const { structureChange, cleanup: structureChangeCleanup } = createStructureChange({ editorAPI });
  const contentChange = createContentChange({ editorAPI });
  const tableSelection = createTableSelection({ editorAPI });
  const snapshotIndex = createSnapshotIndex({ editorAPI });

  const editorStore: CreateEditorStoreResult = {
    get selection() {
      return selection;
    },

    get structureChange() {
      return structureChange;
    },

    get contentChange() {
      return contentChange;
    },

    get tableSelection() {
      return tableSelection;
    },

    get snapshotIndex() {
      return snapshotIndex;
    },

    cleanup() {
      selectionCleanup();
      structureChangeCleanup();
    },
  };

  return editorStore;
};
