import type { TableAxis, TablePublicHandle } from "@rangex/editor/table";
import type { ReactiveTableHandle } from "@rangex/solid";

export interface TableGripProps {
  handle: TablePublicHandle;
  axis: TableAxis;
}

export interface GripsContentProps {
  handle: TablePublicHandle;
  $handle: ReactiveTableHandle;
  mainPopoverId: string;
}
