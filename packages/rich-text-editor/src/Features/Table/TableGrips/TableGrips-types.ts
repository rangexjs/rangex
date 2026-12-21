import type { TableAxis, TableLimits, TablePublicHandle } from "@rangex/editor/table";
import type { ReactiveTableHandle } from "@rangex/solid";

export interface TableGripProps {
  handle: TablePublicHandle;
  axis: TableAxis;
  limits: TableLimits;
}

export interface GripsContentProps {
  handle: TablePublicHandle;
  $handle: ReactiveTableHandle;
  mainPopoverId: string;
  limits: TableLimits;
}
