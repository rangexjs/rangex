import type { TableInsertDeleteAction } from "@rangex/editor/table";
import { For, Show } from "solid-js";

import type { IconName } from "#ui";

import { TableActionButton } from "../TableActionButton";
import { getHeaderColumnInfo, getInsertDeleteInfo } from "../TableActionInfo";
import type { GripsContentProps } from "./TableGrips-types";

type ColInsertDeleteAction = Extract<
  TableInsertDeleteAction,
  "insertColumnLeft" | "insertColumnRight" | "deleteColumn"
>;

const insertDeleteActions: ColInsertDeleteAction[] = [
  "insertColumnLeft",
  "insertColumnRight",
  "deleteColumn",
];

const insertDeleteIcon: Record<ColInsertDeleteAction, IconName> = {
  insertColumnLeft: "TableInsertLeft",
  insertColumnRight: "TableInsertRight",
  deleteColumn: "TableDeleteCol",
};

const insertDeleteLabel: Record<ColInsertDeleteAction, string> = {
  insertColumnLeft: "Insert column left",
  insertColumnRight: "Insert column right",
  deleteColumn: "Delete column",
};

/** The column grip menu's actions. */
export const ColGripsContent = (props: GripsContentProps) => {
  const onHeaderColumnClick = () => {
    const isHeader = !props.$handle.headerColumn().checked;

    props.handle.changeHeaderColumn(isHeader);
  };

  return (
    <>
      <Show when={props.$handle.headerColumn().reason !== "notFirstColumn"}>
        <TableActionButton
          label="Header column"
          icon="TableHeaderCol"
          disabled={() => props.$handle.headerColumn().disabled}
          checked={() => props.$handle.headerColumn().checked}
          info={() => getHeaderColumnInfo({ reason: props.$handle.headerColumn().reason })}
          onClick={onHeaderColumnClick}
        />
      </Show>

      <For each={insertDeleteActions}>
        {(action) => (
          <TableActionButton
            commandfor={props.mainPopoverId}
            command="hide-popover"
            label={insertDeleteLabel[action]}
            icon={insertDeleteIcon[action]}
            disabled={() => props.$handle.insertDelete()[action].disabled}
            checked={() => props.$handle.insertDelete()[action].checked}
            info={() =>
              getInsertDeleteInfo({
                action,
                reason: props.$handle.insertDelete()[action].reason,
                limits: props.limits,
              })
            }
            onClick={() => props.handle.changeInsertDelete(action)}
          />
        )}
      </For>
    </>
  );
};
