import { FloatingPortal } from "@rangex/solid";

import { useEditorContext } from "#context";
import { Icon } from "#ui";

const handleClass = [
  "flex size-full items-center justify-center rounded-sm",
  "bg-neutral-100 text-neutral-400 hover:bg-neutral-200 hover:text-neutral-600",
  "dark:bg-neutral-800 dark:text-neutral-500 dark:hover:bg-neutral-700 dark:hover:text-neutral-300",
  "transition-colors",
];

export const TableEdgeHandles = () => {
  const editor = useEditorContext();
  const { table } = editor;

  if (!table) {
    throw new Error("Table can't be undefined.");
  }

  return (
    <>
      <FloatingPortal mount={table.rowHandleEl} class="mt-1 cursor-ns-resize">
        <div class={["h-3.5", handleClass]} title="Click to add a row, drag to add or remove rows">
          <Icon name="Plus" class="size-3" />
        </div>
      </FloatingPortal>

      <FloatingPortal mount={table.colHandleEl} class="ml-1 cursor-ew-resize">
        <div
          class={["w-3.5", handleClass]}
          title="Click to add a column, drag to add or remove columns"
        >
          <Icon name="Plus" class="size-3" />
        </div>
      </FloatingPortal>
    </>
  );
};
