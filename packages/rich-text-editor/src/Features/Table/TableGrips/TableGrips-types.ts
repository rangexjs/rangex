import type { RangeXEditor } from "@rangex/editor";
import type { TableAxis, TablePublicHandle } from "@rangex/editor/table";

export interface TableGripProps {
  editor: RangeXEditor;
  handle: TablePublicHandle;
  axis: TableAxis;
}
