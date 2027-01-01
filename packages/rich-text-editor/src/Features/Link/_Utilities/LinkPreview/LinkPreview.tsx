import type { JSX } from "@solidjs/web";

import { Icon } from "#ui";

interface LinkPreviewProps {
  editButtonRef: (element: HTMLButtonElement) => void;
  url: string;
  onEdit: () => void;
  onCopy: () => void;
  onUnwrap: () => void;
  class?: JSX.ClassValue;
}

export const LinkPreview = (props: LinkPreviewProps) => {
  return (
    <div class={["flex justify-between gap-2", props.class]}>
      <a
        href={props.url}
        target="_blank"
        rel="noopener"
        class="self-center truncate text-sm font-semibold text-blue-600 dark:text-blue-400"
      >
        {props.url}
        <span class="sr-only"> (opens in new tab)</span>
      </a>
      <div class="space-x-2 justify-self-end whitespace-nowrap">
        <button
          ref={(el) => props.editButtonRef(el)}
          type="button"
          class="btn-neutral-solid rounded-sm p-1"
          onClick={props.onEdit}
        >
          <Icon name="NotePencil" title="Edit link" class="size-4" />
        </button>
        <button type="button" class="btn-neutral-solid rounded-sm p-1" onClick={props.onCopy}>
          <Icon name="CopySimple" title="Copy link" class="size-4" />
        </button>
        <button type="button" class="btn-neutral-solid rounded-sm p-1" onClick={props.onUnwrap}>
          <Icon name="Trash" title="Remove link" class="size-4" />
        </button>
      </div>
    </div>
  );
};
