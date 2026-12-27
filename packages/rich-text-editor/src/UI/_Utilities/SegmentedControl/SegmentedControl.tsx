import type { JSX } from "@solidjs/web";
import { createMemo, For } from "solid-js";

interface Control<Id extends string> {
  id: Id;
  "aria-label"?: string;
  node: JSX.Element;
}

export type SegmentedControlControls<Id extends string> = Control<Id>[];

type SegmentedControlAppearance = "neutral-solid";

const appearanceStyles: Record<
  SegmentedControlAppearance,
  {
    track: JSX.ClassValue;
    button: JSX.ClassValue;
    activeBox: JSX.ClassValue;
  }
> = {
  "neutral-solid": {
    track: ["rounded-md", "bg-neutral-500/10"],
    button: [
      "rounded-sm",
      "text-neutral-500 dark:text-neutral-400",
      "hover:text-neutral-800 dark:hover:text-neutral-200",
      "aria-pressed:text-neutral-900 dark:aria-pressed:text-white",
      "disabled:text-neutral-400 dark:disabled:text-neutral-600",
    ],
    activeBox: [
      "rounded-sm",
      "border border-black/5 bg-white dark:border-transparent dark:bg-white/10",
    ],
  },
};

interface SegmentedControlProps<Id extends string> {
  id: NoInfer<Id>;
  controls: SegmentedControlControls<Id>;
  onChange: (id: Id) => void;
  label: string;
  appearance: SegmentedControlAppearance;
  activeBoxShrink: number;
  disabled?: boolean;
  class?: JSX.ClassValue;
  commonButtonClass?: JSX.ClassValue;
}

export const SegmentedControl = <Id extends string>(props: SegmentedControlProps<Id>) => {
  const anchorName = "--segmented-control";
  const styles = createMemo(() => appearanceStyles[props.appearance]);

  return (
    <fieldset
      aria-label={props.label}
      class={["relative isolate flex min-w-0", styles().track, props.class]}
      style={{ "anchor-scope": anchorName }}
    >
      <For each={props.controls}>
        {(item) => (
          <button
            class={[
              "relative z-10 w-full cursor-pointer",
              styles().button,
              props.commonButtonClass,
            ]}
            type="button"
            disabled={props.disabled}
            onClick={() => props.onChange(item.id)}
            aria-pressed={`${props.id === item.id}`}
            aria-label={item["aria-label"]}
            style={{
              ...(props.id === item.id && {
                "anchor-name": anchorName,
              }),
            }}
          >
            {item.node}
          </button>
        )}
      </For>
      <div
        class={[
          "absolute transition-[left,right]",
          styles().activeBox,
          { hidden: !!props.disabled },
        ]}
        style={{
          "position-anchor": anchorName,
          top: `calc(anchor(top) + ${props.activeBoxShrink}px)`,
          right: `calc(anchor(right) + ${props.activeBoxShrink}px)`,
          bottom: `calc(anchor(bottom) + ${props.activeBoxShrink}px)`,
          left: `calc(anchor(left) + ${props.activeBoxShrink}px)`,
        }}
      />
    </fieldset>
  );
};
