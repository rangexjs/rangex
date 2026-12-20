import { render } from "@solidjs/web";

import { TableContextMenu } from "../TableContextMenu";
import { TableEdgeHandle } from "../TableEdgeHandles";
import { TableGrip } from "../TableGrips";
import type { RegisterTableElementsParams } from "./RegisterTableElements-types";

const edgeHandleClass = {
  row: "mt-1 cursor-ns-resize",
  col: "ml-1 cursor-ew-resize",
} as const;

const gripClass = "shadow-md shadow-neutral-900";

/*
 * Renders a TableContextMenu, TableEdgeHandles and TableGrips into every table's elements the editor creates.
 */
export const registerTableElements = ({
  editor,
  contextMenuOptions,
}: RegisterTableElementsParams) => {
  const { table } = editor;

  if (!table) {
    throw new Error("Table can't be undefined.");
  }

  table.registerContextMenuElement((element, { handle }) => {
    const dispose = render(
      () => <TableContextMenu handle={handle} options={contextMenuOptions} limits={table.limits} />,
      element,
    );

    return () => {
      dispose();
    };
  });

  table.registerEdgeHandleElement((element, { axis }) => {
    element.className = edgeHandleClass[axis];

    const dispose = render(() => <TableEdgeHandle axis={axis} />, element);

    return () => {
      dispose();
      element.className = "";
    };
  });

  table.registerGripElement((element, { handle, axis }) => {
    element.className = gripClass;

    const dispose = render(
      () => <TableGrip handle={handle} axis={axis} limits={table.limits} />,
      element,
    );

    return () => {
      dispose();
      element.className = "";
    };
  });
};
