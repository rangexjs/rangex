import type { ElementRegistry } from "../../../_Utilities";
import type {
  TableAxis,
  TableAxisElementContext,
  TableAxisElements,
} from "../../TableAdapter-types";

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
  edgeHandleRegistry: ElementRegistry<TableAxisElementContext>;
  getContext: (axis: TableAxis) => TableAxisElementContext;
}

export interface CreateTableEdgeHandlesPortResult extends TableEdgeHandlesPort {}
