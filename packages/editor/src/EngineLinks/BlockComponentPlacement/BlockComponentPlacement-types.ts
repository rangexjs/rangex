import type {
  BlockComponentLine,
  ContentFlowNode,
  EditorAPI,
  EditorNode,
  Line,
  List,
  NestedEditable,
} from "@rangex/core";

import type { ComponentsStore } from "#components-store";
import type { BlockComponentName } from "#constants";

/*
 * Which ScopedEditable a `can*` check is evaluated against: `"current"` is the one directly holding the
 * given position, and fails if that one isn't `"block multi-line"`; `"nearest-multi-line"` walks up to
 * the closest `"block multi-line"` one.
 */
export type PlacementScope = "current" | "nearest-multi-line";

/*
 * What a `can*` check looks for: every one of the `allowedComponents` must be allowed by the ScopedEditable the
 * `scope` resolves to.
 */
export interface CanPlaceOptions {
  scope: PlacementScope;
  allowedComponents: BlockComponentName[];
}

export interface CanInsertParams extends CanPlaceOptions {
  fromNode: EditorNode;
}

export type CanInsertResult = boolean;

export type CanInsertFn = (params: CanInsertParams) => CanInsertResult;

export interface InsertParams {
  fromNode: EditorNode;
  lines: Line[];
  shouldReplaceContentLineIfEmpty?: boolean;
}

export type InsertFn = (params: InsertParams) => void;

export interface CanInsertBySelectionParams extends CanPlaceOptions {}

export type CanInsertBySelectionResult = boolean;

export type CanInsertBySelectionFn = (
  params: CanInsertBySelectionParams,
) => CanInsertBySelectionResult;

export interface InsertBySelectionParams {
  lines: Line[];
  shouldReplaceContentLineIfEmpty?: boolean;
}

export type InsertBySelectionFn = (params: InsertBySelectionParams) => void;

export interface CanWrapParams extends CanPlaceOptions {
  fromNode: ContentFlowNode;
  fromOffset: number;
  toNode: ContentFlowNode;
  toOffset: number;
}

export type CanWrapResult = boolean;

export type CanWrapFn = (params: CanWrapParams) => CanWrapResult;

type WrapTarget = NestedEditable | List;

export interface WrapParams {
  fromNode: ContentFlowNode;
  fromOffset: number;
  toNode: ContentFlowNode;
  toOffset: number;
  blockComponentLine: BlockComponentLine;
  target: WrapTarget;
}

export type WrapFn = (params: WrapParams) => void;

export interface CanWrapBySelectionParams extends CanPlaceOptions {}

export type CanWrapBySelectionResult = boolean;

export type CanWrapBySelectionFn = (params: CanWrapBySelectionParams) => CanWrapBySelectionResult;

export interface WrapBySelectionParams {
  blockComponentLine: BlockComponentLine;
  target: WrapTarget;
}

export type WrapBySelectionFn = (params: WrapBySelectionParams) => void;

export interface BlockComponentPlacement {
  canInsert: CanInsertFn;
  insert: InsertFn;
  canInsertBySelection: CanInsertBySelectionFn;
  insertBySelection: InsertBySelectionFn;

  canWrap: CanWrapFn;
  wrap: WrapFn;
  canWrapBySelection: CanWrapBySelectionFn;
  wrapBySelection: WrapBySelectionFn;
}

export interface CreateBlockComponentPlacementParams {
  editorAPI: EditorAPI;
  componentsStore: ComponentsStore;
}

export interface CreateBlockComponentPlacementResult extends BlockComponentPlacement {}
