import type { ElementRegistry } from "../../../_Utilities";
import type {
  AxisElementContext,
  EdgeHandleElementOptions,
  TableAxis,
  TableAxisElements,
} from "../../TableAdapter-types";

export interface TableEdgeHandlesConfigPort {
  getEdgeHandleOptions(): Required<EdgeHandleElementOptions>;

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
  edgeHandleRegistry: ElementRegistry<AxisElementContext, EdgeHandleElementOptions>;
  defaultOptions: Required<EdgeHandleElementOptions>;
  getContext: (axis: TableAxis) => AxisElementContext;
}

export interface CreateTableEdgeHandlesPortResult extends TableEdgeHandlesPort {}
