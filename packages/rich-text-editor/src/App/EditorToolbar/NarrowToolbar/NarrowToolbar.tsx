import type { ToolbarRow } from "#toolbar";

import { ToolbarGroups } from "../ToolbarGroups";

interface NarrowToolbarProps {
  row: ToolbarRow;
}

/*
 * A single row that scrolls sideways. Covers the toolbar's padding, so the buttons scroll up to its edges.
 */
export const NarrowToolbar = (props: NarrowToolbarProps) => {
  return (
    <div class="-m-2 flex scrollbar-none gap-1.5 overflow-x-auto p-2 *:shrink-0">
      <ToolbarGroups row={props.row} />
    </div>
  );
};
