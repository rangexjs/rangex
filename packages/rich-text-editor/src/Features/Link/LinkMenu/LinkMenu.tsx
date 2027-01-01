import { LinkHandle } from "@rangex/solid";
import { createEffect, createSignal, flush, onCleanup } from "solid-js";

import { createTextFieldController } from "#ui";

import { LinkEdit, LinkPreview } from "../_Utilities";
import type { LinkMenuProps } from "./LinkMenu-types";

type MenuView = "preview" | "edit";

export const LinkMenu = (props: LinkMenuProps) => {
  const { link } = props.editor;

  if (!link) {
    throw new Error("Link can't be undefined.");
  }

  const $handle = LinkHandle(props.handle);

  const [view, setView] = createSignal<MenuView>("preview");

  const [displayTextHandle, displayTextControls] = createTextFieldController<HTMLInputElement>({});

  const [urlHandle, urlControls] = createTextFieldController<HTMLInputElement>({
    error: {
      required: { value: true, message: "Field can't be empty." },
      custom: {
        isValid: (value) => {
          const mismatches = link.validatePartial({
            attrs: {
              anchor: {
                href: value,
              },
            },
          });

          return !mismatches;
        },
        message: "URL isn't allowed.",
      },
    },
  });

  const [isNewTab, setIsNewTab] = createSignal(false);

  let editButton: HTMLButtonElement | undefined;

  const getDOMAttrs = () => {
    const domAttrs = props.handle.domAttrs.get();

    if (!domAttrs) {
      throw new Error("DOMAttrs not supposed to be null.");
    }

    return domAttrs;
  };

  const focusDisplayTextInput = () => {
    const input = props.element.querySelector<HTMLInputElement>(`#${displayTextHandle.id}`);

    if (!input) {
      throw new Error("Input wasn't found.");
    }

    input.focus();
  };

  createEffect(
    () => ({ domAttrs: $handle.domAttrs(), view: view(), isOpen: $handle.inlineMenuOpen() }),
    ({ domAttrs, view, isOpen }) => {
      if (!isOpen || view !== "preview" || !domAttrs) {
        return;
      }

      const { anchor } = domAttrs;

      displayTextHandle.reset(props.handle.displayText.get());

      urlHandle.reset(anchor.href);

      setIsNewTab(anchor.target === "_blank");
    },
  );

  const inlineMenuOpenCleanup = props.handle.inlineMenuOpen.subscribe((inlineMenuOpen) => {
    if (!inlineMenuOpen) {
      return;
    }

    setView("preview");
  });

  const focusRequestCleanup = props.handle.onInlineMenuFocusRequest(() => {
    setView("preview");
    flush();

    if (!editButton) {
      throw new Error("EditButton can't be undefined.");
    }

    editButton.focus({ focusVisible: true });
  });

  onCleanup(() => {
    inlineMenuOpenCleanup();
    focusRequestCleanup();
  });

  const onEdit = () => {
    setView("edit");
    flush();
    focusDisplayTextInput();
  };

  const onCopy = () => {
    const { href } = getDOMAttrs().anchor;

    navigator.clipboard.writeText(href);
  };

  const onUnwrap = () => {
    props.handle.unwrap();
  };

  const onNewTabChange = () => {
    setIsNewTab((prev) => !prev);
  };

  const onChangeDisplayText = () => {
    const urlState = urlHandle.validate();

    if (urlState.hasError) {
      return;
    }

    // The attributes first, so the text stays unchanged if they're rejected
    const changeFailed = props.handle.changeDOMAttrs({
      anchor: {
        href: urlHandle.value(),
        target: isNewTab() ? "_blank" : null,
      },
    });

    if (changeFailed) {
      console.warn("Link's attributes were rejected.", changeFailed);
      return;
    }

    // The href as it was written (normalized)
    const { href } = getDOMAttrs().anchor;

    const displayText = displayTextHandle.value() || href;

    props.handle.displayText.set(displayText);

    setView("preview");
  };

  const onCancel = () => {
    setView("preview");
    props.editor.selection.focus({});
  };

  return (
    <>
      <span class="absolute -top-1.5 left-1/2 inline-block size-3 -translate-x-1/2 rotate-45 border-t border-l border-neutral-300 bg-white dark:border-neutral-700 dark:bg-neutral-900" />
      <LinkPreview
        editButtonRef={(el) => (editButton = el)}
        url={$handle.domAttrs()?.anchor.href ?? ""}
        onEdit={onEdit}
        onCopy={onCopy}
        onUnwrap={onUnwrap}
        class={{ hidden: view() !== "preview" }}
      />
      <LinkEdit
        mode="modify"
        displayTextHandle={displayTextHandle}
        displayTextControls={displayTextControls}
        displayTextDisabled={false}
        displayTextPlaceholder="Example"
        urlHandle={urlHandle}
        urlControls={urlControls}
        onNewTabChange={onNewTabChange}
        isNewTab={isNewTab()}
        onApply={onChangeDisplayText}
        onCancel={onCancel}
        class={{ hidden: view() !== "edit" }}
      />
    </>
  );
};
