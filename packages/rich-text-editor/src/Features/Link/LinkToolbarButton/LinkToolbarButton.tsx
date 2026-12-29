import { platform } from "@rangex/editor/helpers";
import { Link, ReadOnly } from "@rangex/solid";
import { createMemo, onSettled } from "solid-js";

import { useEditorContext, useEditorLayoutContext } from "#context";
import { Icon } from "#ui";

import { ToolbarButton } from "../../_Utilities";

/*
 * Matches Ctrl+K, or Cmd+K on Apple devices.
 */
const isLinkShortcut = ({ key, ctrlKey, metaKey, shiftKey, altKey }: KeyboardEvent) => {
  if (key.toLowerCase() !== "k" || shiftKey || altKey) {
    return false;
  }

  const isApple = platform.os === "macos" || platform.os === "ios";

  return isApple ? metaKey && !ctrlKey : ctrlKey && !metaKey;
};

export const LinkToolbarButton = () => {
  const editor = useEditorContext();
  const editorLayout = useEditorLayoutContext();
  const { link, readOnly } = editor;

  if (!link) {
    throw new Error("Link can't be undefined.");
  }

  const $link = Link(link);
  const $readOnly = ReadOnly(readOnly);

  let containerRef: HTMLSpanElement;

  onSettled(() => {
    link.selectionMenu.addExemptNode(containerRef);

    return () => {
      link.selectionMenu.removeExemptNode(containerRef);
    };
  });

  const disabled = createMemo(() => !$link.canInsert() || !!$readOnly?.enabled());

  const onClick = () => {
    if (link.selectionMenu.open.get()) {
      link.selectionMenu.hide();
    } else {
      link.selectionMenu.show();
    }
  };

  // In a link, the shortcut belongs to the editor, which opens the link's own menu
  const onLinkShortcut = (event: KeyboardEvent) => {
    if (!isLinkShortcut(event) || !editor.selection.isFocused || link.selectionActive.get()) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();

    if (disabled()) {
      return;
    }

    link.selectionMenu.show();
  };

  onSettled(() => {
    const editorContainer = editorLayout.editorContainer();

    editorContainer.addEventListener("keydown", onLinkShortcut);

    return () => {
      editorContainer.removeEventListener("keydown", onLinkShortcut);
    };
  });

  return (
    <span ref={(el) => (containerRef = el)}>
      <ToolbarButton
        checked={$link.selectionMenuOpen()}
        disabled={disabled()}
        onClick={onClick}
        aria-expanded={`${$link.selectionMenuOpen()}`}
      >
        <Icon name="SimpleLink" title="Link" class="size-4" />
      </ToolbarButton>
    </span>
  );
};
