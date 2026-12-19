import type { QuickActionsAnchorStyleFn } from "@rangex/editor/table";
import { render } from "@solidjs/web";

import { TableQuickActions } from "../TableQuickActions";
import type { RegisterTableQuickActionsParams } from "./RegisterTableQuickActions-types";

const getAnchorStyle: QuickActionsAnchorStyleFn = (anchorNames) => ({
  "position-anchor": anchorNames.table,
  right: `anchor(right)`,
  bottom: `calc(anchor(${anchorNames.block} top) + 4px)`,
});

/*
 * Renders a TableQuickActions into every table's quick actions element the editor creates, centered on the table above
 * its block.
 */
export const registerTableQuickActions = ({ editor }: RegisterTableQuickActionsParams) => {
  if (!editor.table) {
    throw new Error("Table can't be undefined.");
  }

  editor.table.registerQuickActionsElement(
    (element, { handle }) => {
      const dispose = render(() => <TableQuickActions editor={editor} handle={handle} />, element);

      return () => {
        dispose();
      };
    },
    { getAnchorStyle },
  );
};
