import type { TableInsertDeleteAction, TableSectionTypeAction } from "@rangex/editor/table";
import { For, Show } from "solid-js";

import type { IconName } from "#ui";

import { TableActionButton } from "../TableActionButton";
import { TableMenuSeparator } from "../TableMenuSeparator";
import { TableSegmentedControl } from "../TableSegmentedControl";
import type { GripsContentProps } from "./TableGrips-types";

type RowInsertDeleteAction = Extract<
  TableInsertDeleteAction,
  "insertRowAbove" | "insertRowBelow" | "deleteRow"
>;

const insertActions: RowInsertDeleteAction[] = ["insertRowAbove", "insertRowBelow"];

const deleteActions: RowInsertDeleteAction[] = ["deleteRow"];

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

const sectionActions: TableSectionTypeAction[] = ["header", "body", "footer"];

const sectionLabel: Record<TableSectionTypeAction, string> = {
  header: "Header",
  body: "Body",
  footer: "Footer",
};

interface ActionGroupProps extends GripsContentProps {
  actions: RowInsertDeleteAction[];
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

/** The row grip menu's available actions, in groups. */
export const RowGripsContent = (props: GripsContentProps) => {
  return (
    <>
      <TableSegmentedControl
        label="Row type"
        options={sectionActions.map((action) => ({
          label: sectionLabel[action],
          checked: () => props.$handle.sectionType()[action].checked,
          disabled: () => props.$handle.sectionType()[action].disabled,
          onClick: () => props.handle.changeSectionType(action),
        }))}
      />

      <ActionGroup {...props} actions={insertActions} />
      <ActionGroup {...props} actions={deleteActions} />
    </>
  );
};
