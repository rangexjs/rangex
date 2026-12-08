import { FloatingPortal, ReadOnly, Table } from "@rangex/solid";

import { useEditorContext } from "#context";
import { ToggleButton } from "#ui";

export const TableQuickActions = () => {
  const editor = useEditorContext();
  const { table, readOnly } = editor;

  if (!table) {
    throw new Error("Table can't be undefined.");
  }

  const $table = Table(table);
  const $readOnly = ReadOnly(readOnly);

  const isFullWidth = () => $table.widthMode() === "full";

  const onFullWidthToggle = () => {
    table.changeWidthMode(isFullWidth() ? "exact" : "full");
  };

  return (
    // TODO: the table's quick actions and widthMode are temporarily disabled; fix comes later.
    <FloatingPortal mount={table.quickActions.element} class="hidden">
      <label class="z-20 flex items-center gap-2 rounded-md border border-neutral-200 bg-white px-3 py-1.5 shadow-xs dark:border-neutral-700 dark:bg-neutral-900">
        <span class="text-xs font-medium whitespace-nowrap text-neutral-600 dark:text-neutral-300">
          Full width
        </span>
        <ToggleButton
          checked={isFullWidth()}
          label="Full width"
          disabled={$readOnly?.isEnabled()}
          onClick={onFullWidthToggle}
        />
      </label>
    </FloatingPortal>
  );
};
