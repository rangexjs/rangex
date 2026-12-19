import type { ElementRegistry } from "../../../_Utilities";
import type { AxisElementContext, TableAxis, TableAxisElements } from "../../TableAdapter-types";

export interface TableEdgeHandlesConfigPort {
  createEdgeHandleElements(): TableAxisElements;
  removeEdgeHandleElements(): void;
}

export interface TableEdgeHandlesPort {
  configPort: TableEdgeHandlesConfigPort;
}

export interface TableEdgeHandlesPortInternals {
  edgeHandleElements: TableAxisElements | null;
}

export interface CreateTableEdgeHandlesPortParams {
  edgeHandleRegistry: ElementRegistry<AxisElementContext, never>;
  getContext: (axis: TableAxis) => AxisElementContext;
}

export interface CreateTableEdgeHandlesPortResult extends TableEdgeHandlesPort {}
