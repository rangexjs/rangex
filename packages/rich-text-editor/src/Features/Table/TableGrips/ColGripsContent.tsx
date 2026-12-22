import type { TableInsertDeleteAction } from "@rangex/editor/table";
import { For, Show } from "solid-js";

import type { IconName } from "#ui";

import { TableActionButton } from "../TableActionButton";
import { TableMenuSeparator } from "../TableMenuSeparator";
import { FullWidthAction } from "./FullWidthAction";
import type { GripsContentProps } from "./TableGrips-types";

type ColInsertDeleteAction = Extract<
  TableInsertDeleteAction,
  "insertColumnLeft" | "insertColumnRight" | "deleteColumn"
>;

const insertActions: ColInsertDeleteAction[] = ["insertColumnLeft", "insertColumnRight"];

const deleteActions: ColInsertDeleteAction[] = ["deleteColumn"];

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

interface ActionGroupProps extends GripsContentProps {
  actions: ColInsertDeleteAction[];
}

/*
 * Renders the group's available actions, after a separator hidden when the group is the menu's first child.
 */
const ActionGroup = (props: ActionGroupProps) => {
  return (
    <Show when={props.actions.some((action) => !props.$handle.insertDelete()[action].disabled)}>
      <TableMenuSeparator />
      <For each={props.actions}>
        {(action) => (
          <Show when={!props.$handle.insertDelete()[action].disabled}>
            <TableActionButton
              commandfor={props.mainPopoverId}
              command="hide-popover"
              label={insertDeleteLabel[action]}
              icon={insertDeleteIcon[action]}
              disabled={() => props.$handle.insertDelete()[action].disabled}
              checked={() => props.$handle.insertDelete()[action].checked}
              onClick={() => props.handle.changeInsertDelete(action)}
            />
          </Show>
        )}
      </For>
    </Show>
  );
};

/** The column grip menu's available actions, in groups. */
export const ColGripsContent = (props: GripsContentProps) => {
  const onHeaderColumnClick = () => {
    const isHeader = !props.$handle.headerColumn().checked;

    props.handle.changeHeaderColumn(isHeader);
  };

  return (
    <>
      <Show when={!props.$handle.headerColumn().disabled}>
        <TableActionButton
          label="Header column"
          icon="TableHeaderCol"
          disabled={() => props.$handle.headerColumn().disabled}
          checked={() => props.$handle.headerColumn().checked}
          onClick={onHeaderColumnClick}
        />
      </Show>

      <FullWidthAction handle={props.handle} $handle={props.$handle} />

      <ActionGroup {...props} actions={insertActions} />
      <ActionGroup {...props} actions={deleteActions} />
    </>
  );
};
