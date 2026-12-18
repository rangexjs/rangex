import {
  contentChangeEventType,
  editorSelectionChangeEventType,
  selectionStylesChangeEventType,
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
  CreateSelectionStylesParams,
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
    get(params) {
      const selectionBoundaryPoints = selectionState.get(params);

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
 * Creates the selection styles source: it notifies whenever the format styles at the selection change, whether the
 * selection moved or formatting was applied to it.
 */
const createSelectionStyles = ({ editorAPI }: CreateSelectionStylesParams): DerivedStateSource => {
  const selectionStyles: DerivedStateSource = {
    subscribe(callback) {
      const unsubscribe = editorAPI.subscribeEditorEvent({
        type: selectionStylesChangeEventType,
        callback: () => {
          callback();
        },
      });

      return unsubscribe;
    },
  };

  return selectionStyles;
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
 * Creates the editor's shared states, derived from the editor itself, for every Adapter and Feature to read: selection
 * holds the editor selection's boundary points and notifies when they change, tableSelection notifies on every change
 * of a table's multi-cell selection, selectionStyles on every change of the selection's format styles, contentChange on every content change (text edits included), structureChange on
 * every structural change under the RootEditable and snapshotIndex on every snapshot index change. Returns them with a cleanup function.
 */
export const createEditorStore = ({
  editorAPI,
  scheduler,
}: CreateEditorStoreParams): CreateEditorStoreResult => {
  const { selection, cleanup: selectionCleanup } = createSelectionState({ editorAPI, scheduler });
  const tableSelection = createTableSelection({ editorAPI });
  const selectionStyles = createSelectionStyles({ editorAPI });
  const contentChange = createContentChange({ editorAPI });
  const { structureChange, cleanup: structureChangeCleanup } = createStructureChange({ editorAPI });
  const snapshotIndex = createSnapshotIndex({ editorAPI });

  const editorStore: CreateEditorStoreResult = {
    get selection() {
      return selection;
    },

    get tableSelection() {
      return tableSelection;
    },

    get selectionStyles() {
      return selectionStyles;
    },

    get contentChange() {
      return contentChange;
    },

    get structureChange() {
      return structureChange;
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
