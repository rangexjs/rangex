import type { RangeXEditor } from "@rangex/editor";
import type { TableAxis, TableLimits, TablePublicHandle } from "@rangex/editor/table";

export interface TableEdgeHandleProps {
  editor: RangeXEditor;
  handle: TablePublicHandle;
  axis: TableAxis;
  limits: TableLimits;
}
