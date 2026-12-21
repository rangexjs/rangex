import type { BindDerivedStateParams, ReadableState, Scheduler, WritableState } from "#utilities";

import type { ElementRegistry } from "../../../_Utilities";
import type {
  AxisElementContext,
  GripDragStartParams,
  GripElementOptions,
  GripMoveParams,
  GripSelectParams,
  OnGripDragStartCallbackFn,
  OnGripMoveCallbackFn,
  OnGripSelectCallbackFn,
  OnSetLockedGripCallbackFn,
  TableAxis,
  TableAxisElements,
} from "../../TableAdapter-types";

export interface TableGripsConfigPort {
  readonly lockedGrip: ReadableState<TableAxis | null>;

  getGripOptions(): Required<GripElementOptions>;

  bindGripsOpen(params: BindDerivedStateParams<boolean>): () => void;
  bindLockedGrip(params: BindDerivedStateParams<TableAxis | null>): () => void;

  onGripDragStart(callback: OnGripDragStartCallbackFn): () => void;
  onGripSelect(callback: OnGripSelectCallbackFn): () => void;
  onSetLockedGrip(callback: OnSetLockedGripCallbackFn): () => void;

  notifyGripMove(params: GripMoveParams): void;

  createGripElements(): TableAxisElements;
  removeGripElements(): void;
}

export interface TableGripsPublicPort {
  readonly gripsOpen: ReadableState<boolean>;
  readonly lockedGrip: WritableState<TableAxis | null>;

  gripDragStart(params: GripDragStartParams): void;
  gripSelect(params: GripSelectParams): void;

  onGripMove(callback: OnGripMoveCallbackFn): () => void;
}

export interface TableGripsPort {
  configPort: TableGripsConfigPort;
  publicPort: TableGripsPublicPort;
}

export interface TableGripsPortInternals {
  gripElements: TableAxisElements | null;
}

export interface CreateTableGripsPortParams {
  scheduler: Scheduler;
  gripRegistry: ElementRegistry<AxisElementContext, GripElementOptions>;
  defaultOptions: Required<GripElementOptions>;
  getContext: (axis: TableAxis) => AxisElementContext;
}

export interface CreateTableGripsPortResult extends TableGripsPort {}
