import type { TableInsertDeleteAction } from "@rangex/editor/table";
import { For } from "solid-js";

import type { IconName } from "#ui";

import { TableActionButton } from "../TableActionButton";
import { getInsertDeleteInfo } from "../TableActionInfo";
import type { GripsContentProps } from "./TableGrips-types";

type RowInsertDeleteAction = Extract<
  TableInsertDeleteAction,
  "insertRowAbove" | "insertRowBelow" | "deleteRow"
>;

const insertDeleteActions: RowInsertDeleteAction[] = [
  "insertRowAbove",
  "insertRowBelow",
  "deleteRow",
];

const insertDeleteIcon: Record<RowInsertDeleteAction, IconName> = {
  insertRowAbove: "TableInsertAbove",
  insertRowBelow: "TableInsertBelow",
  deleteRow: "TableDeleteRow",
};

const insertDeleteLabel: Record<RowInsertDeleteAction, string> = {
  insertRowAbove: "Insert row above",
  insertRowBelow: "Insert row below",
  deleteRow: "Delete row",
};

/** The row grip menu's actions. */
export const RowGripsContent = (props: GripsContentProps) => {
  return (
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
  );
};
