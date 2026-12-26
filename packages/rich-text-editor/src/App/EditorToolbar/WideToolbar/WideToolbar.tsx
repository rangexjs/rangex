import { For } from "solid-js";

import type { ToolbarLayout } from "#toolbar";

import { ToolbarGroups } from "../ToolbarGroups";

interface WideToolbarProps {
  layout: ToolbarLayout;
}

export const WideToolbar = (props: WideToolbarProps) => {
  return (
    <For each={props.layout}>
      {(row) => (
        <div class="flex flex-wrap gap-1.5">
          <ToolbarGroups row={row} />
        </div>
      )}
    </For>
  );
};
