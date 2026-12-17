import type { EditorAPI, EditorText } from "@rangex/core";

import type { DerivedStateSource, Scheduler } from "#utilities";

export interface SelectionBoundaryPoints {
  fromText: EditorText;
  fromOffset: number;
  toText: EditorText;
  toOffset: number;
}

export interface SelectionState extends DerivedStateSource {
  get(): SelectionBoundaryPoints;
}

export interface EditorStore {
  readonly selection: SelectionState;
  readonly structureChange: DerivedStateSource;
  readonly contentChange: DerivedStateSource;
  readonly tableSelection: DerivedStateSource;
  readonly snapshotIndex: DerivedStateSource;
  cleanup(): void;
}

export interface CreateSelectionStateParams {
  editorAPI: EditorAPI;
  scheduler: Scheduler;
}

export interface CreateSelectionStateResult {
  selection: SelectionState;
  cleanup(): void;
}

export interface CreateStructureChangeParams {
  editorAPI: EditorAPI;
}

export interface CreateStructureChangeResult {
  structureChange: DerivedStateSource;
  cleanup(): void;
}

export interface CreateContentChangeParams {
  editorAPI: EditorAPI;
}

export interface CreateTableSelectionParams {
  editorAPI: EditorAPI;
}

export interface CreateSnapshotIndexParams {
  editorAPI: EditorAPI;
}

export interface CreateEditorStoreParams {
  editorAPI: EditorAPI;
  scheduler: Scheduler;
}

export interface CreateEditorStoreResult extends EditorStore {}
