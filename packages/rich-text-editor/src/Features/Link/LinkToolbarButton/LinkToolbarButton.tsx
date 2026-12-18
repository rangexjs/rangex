import { Link, ReadOnly } from "@rangex/solid";
import { createMemo, onSettled } from "solid-js";

import { useEditorContext } from "#context";
import { Icon } from "#ui";

import { ToolbarButton } from "../../_Utilities";

export const LinkToolbarButton = () => {
  const editor = useEditorContext();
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
