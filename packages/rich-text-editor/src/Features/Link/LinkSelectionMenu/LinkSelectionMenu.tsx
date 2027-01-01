import { FloatingPortal } from "@rangex/solid";
import { createSignal, flush, onCleanup } from "solid-js";

import { useEditorContext } from "#context";
import { createTextFieldController } from "#ui";

import { getDisplayTextField, LinkEdit } from "../_Utilities";

export const LinkSelectionMenu = () => {
  const editor = useEditorContext();
  const { link } = editor;

  if (!link) {
    throw new Error("Link can't be undefined.");
  }

  const [displayTextHandle, displayTextControls] = createTextFieldController<HTMLInputElement>({});
  const [displayTextDisabled, setDisplayTextDisabled] = createSignal(false);
  const [displayTextPlaceholder, setDisplayTextPlaceholder] = createSignal("");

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

  const selectionMenuEl = link.selectionMenu.element;

  const refreshFields = () => {
    const { value, disabled, placeholder } = getDisplayTextField(link.getDisplayText());
    displayTextHandle.reset(value);
    setDisplayTextDisabled(disabled);
    setDisplayTextPlaceholder(placeholder);

    urlHandle.reset();
    setIsNewTab(false);

    flush();

    // With selected text, only the URL is left to fill in
    const inputId = value || disabled ? urlHandle.id : displayTextHandle.id;

    const input = selectionMenuEl.querySelector<HTMLInputElement>(`#${inputId}`);

    if (!input) {
      throw new Error("Input wasn't found.");
    }

    input.focus();
  };

  const selectionMenuOpenUpdateCleanup = link.selectionMenu.open.subscribe((open) => {
    if (!open) {
      return;
    }

    refreshFields();
  });

  onCleanup(() => {
    selectionMenuOpenUpdateCleanup();
  });

  const onInsert = () => {
    const urlState = urlHandle.validate();

    if (urlState.hasError) {
      return;
    }

    const url = urlHandle.value().trim();
    const displayText = displayTextHandle.value() || url;

    link.insert({
      displayText,
      attrs: {
        anchor: {
          href: url,
          target: isNewTab() ? "_blank" : null,
        },
      },
    });

    link.selectionMenu.hide();
  };

  const onNewTabChange = () => {
    setIsNewTab((prev) => !prev);
  };

  const onCancel = () => {
    link.selectionMenu.hide();
    editor.selection.focus({});
  };

  return (
    <FloatingPortal
      mount={selectionMenuEl}
      class="z-20 w-64 overflow-visible rounded-lg border border-neutral-300 bg-white p-2 shadow-md dark:border-neutral-700 dark:bg-neutral-900"
    >
      <span class="absolute -top-2 left-1/2 inline-block size-4 -translate-x-1/2 rotate-45 border-t border-l border-neutral-300 bg-white dark:border-neutral-700 dark:bg-neutral-900" />
      <LinkEdit
        mode="insert"
        displayTextHandle={displayTextHandle}
        displayTextControls={displayTextControls}
        displayTextDisabled={displayTextDisabled()}
        displayTextPlaceholder={displayTextPlaceholder()}
        urlHandle={urlHandle}
        urlControls={urlControls}
        onNewTabChange={onNewTabChange}
        isNewTab={isNewTab()}
        onApply={onInsert}
        onCancel={onCancel}
      />
    </FloatingPortal>
  );
};
