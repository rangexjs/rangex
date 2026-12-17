import type { BindDerivedStateParams, ReadableState, Scheduler } from "#utilities";

import type { ElementRegistry } from "../../../_Utilities";
import type {
  GripDragStartParams,
  OnGripDragStartCallbackFn,
  TableAxis,
  TableAxisElementContext,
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
  gripRegistry: ElementRegistry<TableAxisElementContext>;
  getContext: (axis: TableAxis) => TableAxisElementContext;
}

export interface CreateTableGripsPortResult extends TableGripsPort {}
