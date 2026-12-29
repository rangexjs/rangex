import { Table } from "@rangex/solid";
import { createMemo } from "solid-js";

import { useEditorContext } from "#context";

import { type ComponentDropdownOption, lineLabels } from "../../_Utilities";
import { TableModal } from "../TableToolbarButton";

/*
 * Creates the Table option of the toolbar's component dropdown. It opens a modal to choose the table's size.
 */
export const createTableOption = () => {
  const editor = useEditorContext();
  const { table } = editor;

  if (!table) {
    throw new Error("Table can't be undefined.");
  }

  const $table = Table(table);

  const maxRows = Math.min(10, table.limits.maxRows);
  const maxCols = Math.min(10, table.limits.maxCols);

  let modal: HTMLDialogElement | undefined;

  const disabled = createMemo(() => !$table.canInsert());

  const OptionModal = () => (
    <TableModal ref={(el) => (modal = el)} table={table} maxRows={maxRows} maxCols={maxCols} />
  );

  const option = createMemo<ComponentDropdownOption>(() => ({
    icon: "Table",
    text: lineLabels.table,
    checked: false,
    disabled: disabled(),
    modal: OptionModal,
    onClick: () => {
      if (!modal) {
        throw new Error("Modal can't be undefined.");
      }

      modal.showModal();
    },
  }));

  return option;
};
