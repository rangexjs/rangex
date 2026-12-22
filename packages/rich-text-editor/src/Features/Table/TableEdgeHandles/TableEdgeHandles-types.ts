import type { TableAxis, TableLimits, TablePublicHandle } from "@rangex/editor/table";

export interface TableEdgeHandleProps {
  handle: TablePublicHandle;
  axis: TableAxis;
  limits: TableLimits;
}
