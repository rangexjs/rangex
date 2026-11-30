import { For } from "solid-js";

import type { StatusBarProps } from "./StatusBar-types";

export const StatusBar = (props: StatusBarProps) => (
  <div
    class={[
      "items-center justify-end gap-3 border-t border-neutral-200 bg-white px-3 py-1 text-xs text-neutral-500 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400",
      props.components.length === 0 ? "hidden" : "flex",
      props.class,
    ]}
  >
    <For each={props.components}>{(StatusBarComponent) => <StatusBarComponent />}</For>
  </div>
);
