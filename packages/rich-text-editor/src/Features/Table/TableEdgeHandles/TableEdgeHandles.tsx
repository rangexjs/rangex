import { ReadOnly, TableHandle } from "@rangex/solid";
import { Show } from "solid-js";

import { Icon } from "#ui";

import type { TableEdgeHandleProps } from "./TableEdgeHandles-types";

const edgeHandleTitle = {
  row: "Click to add a row, drag to add or remove rows",
  col: "Click to add a column, drag to add or remove columns",
} as const;

/*
 * Adds and removes rows or columns. Shows the table's limit instead of the plus icon once the table reached it.
 */
export const TableEdgeHandle = (props: TableEdgeHandleProps) => {
  const $handle = TableHandle(props.handle);
  const $readOnly = ReadOnly(props.editor.readOnly);

  const isLimitReached = () => $handle.limitReached()[props.axis];

  const limitText = () =>
    ({ row: `${props.limits.maxRows} rows`, col: `${props.limits.maxCols} columns` })[props.axis];

  const limitTitle = () => {
    const removableText = { row: "rows", col: "columns" }[props.axis];

    return `This table has reached its limit of ${limitText()}. Drag to remove empty ${removableText}.`;
  };

  return (
    <div
      hidden={!!$readOnly?.enabled()}
      class={[
        "flex btn-neutral-solid cursor-[inherit] items-center justify-center rounded-sm",
        {
          "h-4": props.axis === "row",
          "h-full w-4": props.axis === "col",
        },
      ]}
      title={isLimitReached() ? limitTitle() : edgeHandleTitle[props.axis]}
    >
      <Show when={isLimitReached()} fallback={<Icon name="Plus" class="size-2" />}>
        <span
          class={[
            "truncate text-[10px] leading-none font-medium select-none",
            { "max-h-full [writing-mode:vertical-rl]": props.axis === "col" },
          ]}
        >
          Limit reached: {limitText()}
        </span>
      </Show>
    </div>
  );
};
