import type { BindDerivedStateParams, ReadableState, Scheduler } from "#utilities";

import type { ElementRegistry } from "../../../_Utilities";
import type {
  AxisElementContext,
  GripDragStartParams,
  OnGripDragStartCallbackFn,
  TableAxis,
  TableAxisElements,
} from "../../TableAdapter-types";

export interface TableGripsConfigPort {
  bindGripsOpen(params: BindDerivedStateParams<boolean>): () => void;

  onGripDragStart(callback: OnGripDragStartCallbackFn): () => void;

  createGripElements(): TableAxisElements;
  removeGripElements(): void;
}

export interface TableGripsPublicPort {
  readonly gripsOpen: ReadableState<boolean>;

  gripDragStart(params: GripDragStartParams): void;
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
  gripRegistry: ElementRegistry<AxisElementContext, never>;
  getContext: (axis: TableAxis) => AxisElementContext;
}

export interface CreateTableGripsPortResult extends TableGripsPort {}
