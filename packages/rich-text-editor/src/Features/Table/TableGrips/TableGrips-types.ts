import type { TableAxis, TableLimits, TablePublicHandle } from "@rangex/editor/table";

export interface TableGripProps {
  handle: TablePublicHandle;
  axis: TableAxis;
  limits: TableLimits;
}
