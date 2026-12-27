import { For } from "solid-js";

import type { WideToolbarRow } from "#toolbar";

import { ToolbarGroups } from "../ToolbarGroups";

interface WideToolbarProps {
  rows: WideToolbarRow[];
}

export const WideToolbar = (props: WideToolbarProps) => {
  return (
    <div class="flex flex-col gap-1 p-2">
      <For each={props.rows}>
        {(row) => (
          <div class="flex flex-wrap gap-1.5">
            <ToolbarGroups groups={row} />
          </div>
        )}
      </For>
    </div>
  );
};
