import { createSignal, Show } from "solid-js";

import { ToolbarButton } from "#features";
import type { NarrowToolbarRow, SubToolbar } from "#toolbar";
import { Icon } from "#ui";

import { ToolbarGroups } from "../ToolbarGroups";

interface NarrowToolbarProps {
  row: NarrowToolbarRow;
}

const scrollableRowClass = "flex min-w-0 scrollbar-thin gap-1.5 overflow-x-auto p-2 *:shrink-0";

/*
 * A single row that scrolls sideways. An open sub-toolbar lies over it. The row stays mounted below, so its open popovers
 * and its scroll position are kept. The padding is inside the row, so the buttons scroll up to the toolbar's edges.
 */
export const NarrowToolbar = (props: NarrowToolbarProps) => {
  const [openSubToolbar, setOpenSubToolbar] = createSignal<SubToolbar | null>(null);

  return (
    <div class="grid *:col-start-1 *:row-start-1">
      <div
        class={[
          scrollableRowClass,
          "transition-[opacity,visibility] duration-150",
          { "invisible opacity-0": openSubToolbar() !== null },
        ]}
      >
        <ToolbarGroups groups={props.row} onSubToolbarOpen={setOpenSubToolbar} />
      </div>
      <Show when={openSubToolbar()} keyed>
        {(subToolbar) => (
          <div class="flex min-w-0" role="group" aria-label={subToolbar.label}>
            <span
              role="presentation"
              class="shrink-0 border-r border-neutral-200 p-2 dark:border-neutral-700"
              // Leaves the focus in the text, so the virtual keyboard stays open
              onPointerDown={(event) => event.preventDefault()}
            >
              <ToolbarButton onClick={() => setOpenSubToolbar(null)}>
                <Icon name="ArrowLeft" title="Back" class="size-4" />
              </ToolbarButton>
            </span>
            <div class={["toolbar-reveal flex-1", scrollableRowClass]}>
              <ToolbarGroups groups={subToolbar.groups} />
            </div>
          </div>
        )}
      </Show>
    </div>
  );
};
