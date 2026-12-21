import { render } from "@solidjs/web";

import { TableQuickActions } from "../TableQuickActions";
import type { RegisterTableQuickActionsParams } from "./RegisterTableQuickActions-types";

/*
 * Renders a TableQuickActions into every table's quick actions element the editor creates.
 */
export const registerTableQuickActions = ({ editor }: RegisterTableQuickActionsParams) => {
  if (!editor.table) {
    throw new Error("Table can't be undefined.");
  }

  editor.table.registerQuickActionsElement((element, { handle }) => {
    const dispose = render(() => <TableQuickActions editor={editor} handle={handle} />, element);

    return () => {
      dispose();
    };
  });
};
