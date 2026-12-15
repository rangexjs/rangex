import { CodeBlockHandle, ReadOnly } from "@rangex/solid";
import { createSignal } from "solid-js";

import { Icon } from "#ui";

import { CodeBlockHighlight } from "./CodeBlockHighlight";
import type { CodeBlockQuickActionsProps } from "./CodeBlockQuickActions-types";

export const CodeBlockQuickActions = (props: CodeBlockQuickActionsProps) => {
  const $handle = CodeBlockHandle(props.handle);
  const $readOnly = ReadOnly(props.editor.readOnly);

  const [copied, setCopied] = createSignal(false);

  const onCopyClick = (() => {
    let timeoutId = NaN;
    return () => {
      const plainText = props.handle.getPlainText();
      const lines = plainText.join("\n");
      navigator.clipboard.writeText(lines);
      setCopied(true);
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => setCopied(false), 1200);
    };
  })();

  return (
    <div class="z-20 flex items-center gap-1 rounded-md border border-neutral-200 bg-white p-0.5 shadow-xs dark:border-neutral-700 dark:bg-neutral-900">
      <button
        type="button"
        class="btn-menu-trigger flex items-center justify-center rounded p-1"
        aria-label="Copy code"
        disabled={$readOnly?.isEnabled()}
        onClick={onCopyClick}
      >
        <Icon name={copied() ? "Check" : "CopySimple"} class="size-4" />
      </button>

      <CodeBlockHighlight
        handle={props.handle}
        $handle={$handle}
        readOnly={$readOnly}
        options={props.options}
      />
    </div>
  );
};
