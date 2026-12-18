import { Icon } from "#ui";

import type { TableEdgeHandleProps } from "./TableEdgeHandles-types";

const edgeHandleTitle = {
  row: "Click to add a row, drag to add or remove rows",
  col: "Click to add a column, drag to add or remove columns",
} as const;

export const TableEdgeHandle = (props: TableEdgeHandleProps) => (
  <div
    class={[
      "btn-neutral-solid flex items-center justify-center rounded-sm",
      {
        "h-4": props.axis === "row",
        "h-full w-4": props.axis === "col",
      },
    ]}
    title={edgeHandleTitle[props.axis]}
  >
    <Icon name="Plus" class="size-2" />
  </div>
);
