import { createMemo, For } from "solid-js";

export interface TableSegmentedControlOption {
  label: string;
  checked: () => boolean | undefined;
  disabled: () => boolean;
  onClick: () => void;
}

export interface TableSegmentedControlOptionClickParams {
  event: MouseEvent;
  option: TableSegmentedControlOption;
}

export interface TableSegmentedControlProps {
  label: string;
  options: TableSegmentedControlOption[];
  onOptionClick: (params: TableSegmentedControlOptionClickParams) => void;
}

const firstAnchorName = "--segment-first";
const lastAnchorName = "--segment-last";

const rangeCenter = `calc((anchor(${firstAnchorName} left) + anchor(${lastAnchorName} right)) / 2)`;

interface GetAnchorNameParams {
  index: number;
  firstIndex: number;
  lastIndex: number;
}

/** Returns the anchor names of the given option's button: first and/or last of the active ones. */
const getAnchorName = ({ index, firstIndex, lastIndex }: GetAnchorNameParams) => {
  const anchorNames = [
    ...(index === firstIndex ? [firstAnchorName] : []),
    ...(index === lastIndex ? [lastAnchorName] : []),
  ];

  const anchorName = anchorNames.join(", ") || undefined;

  return anchorName;
};

/*
 * A captioned segmented control where several options can be active. Adjacent active options read as one box, others as
 * separate boxes.
 */
export const TableSegmentedControl = (props: TableSegmentedControlProps) => {
  const activeIndexes = createMemo(() =>
    props.options.flatMap((option, index) => (option.checked() ? [index] : [])),
  );

  const firstIndex = createMemo(() => activeIndexes()[0] ?? -1);
  const lastIndex = createMemo(() => activeIndexes().at(-1) ?? -1);

  const isRange = createMemo(() => {
    const activeCount = activeIndexes().length;
    const isContiguous = lastIndex() - firstIndex() + 1 === activeCount;

    return isContiguous;
  });

  const isHidden = createMemo(() => !activeIndexes().length);

  const onClick = ({ event, option }: TableSegmentedControlOptionClickParams) => {
    if (option.disabled()) {
      return;
    }

    props.onOptionClick({ event, option });
  };

  return (
    <div class="flex flex-col gap-1">
      <span class="px-1 text-xs font-medium text-neutral-500 dark:text-neutral-400">
        {props.label}
      </span>
      <fieldset
        aria-label={props.label}
        class="relative isolate flex min-w-0 rounded-md bg-neutral-500/10"
        style={{ "anchor-scope": "all" }}
      >
        <For each={props.options}>
          {(option, index) => (
            <button
              type="button"
              class={[
                "relative z-10 inline-flex w-full cursor-pointer items-center justify-center rounded-sm px-2 py-1 text-xs font-semibold",
                "text-neutral-500 dark:text-neutral-400",
                "hover:text-neutral-800 dark:hover:text-neutral-200",
                "aria-pressed:text-neutral-900 dark:aria-pressed:text-white",
              ]}
              aria-pressed={`${!!option.checked()}`}
              style={{
                "anchor-name": getAnchorName({
                  index: index(),
                  firstIndex: firstIndex(),
                  lastIndex: lastIndex(),
                }),
              }}
              onClick={(event) => onClick({ event, option })}
            >
              {option.label}
            </button>
          )}
        </For>

        <div
          class={[
            "absolute border-black/5 bg-white transition-[left,right,border-radius] dark:border-transparent dark:bg-white/10",
            {
              "rounded-l-sm border-y border-l": isRange(),
              "rounded-sm border": !isRange(),
              hidden: isHidden(),
            },
          ]}
          style={{
            top: `anchor(${firstAnchorName} top)`,
            bottom: `anchor(${firstAnchorName} bottom)`,
            left: `anchor(${firstAnchorName} left)`,
            right: isRange() ? rangeCenter : `anchor(${firstAnchorName} right)`,
          }}
        />
        <div
          class={[
            "absolute border-black/5 bg-white transition-[left,right,border-radius] dark:border-transparent dark:bg-white/10",
            {
              "rounded-r-sm border-y border-r": isRange(),
              "rounded-sm border": !isRange(),
              hidden: isHidden(),
            },
          ]}
          style={{
            top: `anchor(${lastAnchorName} top)`,
            bottom: `anchor(${lastAnchorName} bottom)`,
            left: isRange() ? rangeCenter : `anchor(${lastAnchorName} left)`,
            right: `anchor(${lastAnchorName} right)`,
          }}
        />
      </fieldset>
    </div>
  );
};
