import { useEditorContext } from "#context";

import type { EditorAreaProps } from "./EditorArea-types";

export const EditorArea = (props: EditorAreaProps) => {
  const editor = useEditorContext();

  const handlePointerDown = (event: PointerEvent) => {
    if (event.target !== event.currentTarget) {
      return;
    }

    event.preventDefault();

    editor.selection.focus({});
  };

  return (
    <div
      class={[
        "editor-area max-h-(--rx-content-max-height,none) min-h-(--rx-content-min-height,0px) overflow-y-auto transition-colors focus-within:shadow-[inset_0_0_4px_-2px_color-mix(in_oklab,var(--color-neutral-400)_84%,transparent)]",
        props.class,
      ]}
      role="presentation"
      onPointerDown={handlePointerDown}
    >
      {props.children}
    </div>
  );
};
