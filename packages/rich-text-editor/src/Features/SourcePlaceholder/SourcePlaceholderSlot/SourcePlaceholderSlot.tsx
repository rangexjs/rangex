import { SourcePlaceholderHandle } from "@rangex/solid";
import { onCleanup } from "solid-js";

import { detectMediaFileType } from "../_Utilities";
import { createSourceResolver } from "./CreateSourceResolver";
import { NoSupportedSourceTypes } from "./NoSupportedSourceTypes";
import { SourcePicker } from "./SourcePicker";
import type { SourcePlaceholderSlotProps } from "./SourcePlaceholderSlot-types";
import { StatusIndicator } from "./StatusIndicator";

/**
 * Solid UI for an unresolved source placeholder — drag&drop anywhere on the card, or a
 * SourcePicker. Every capture goes through a source resolver, which replaces the placeholder
 * (see createSourceResolver).
 */
export const SourcePlaceholderSlot = (props: SourcePlaceholderSlotProps) => {
  const { sourcePlaceholder } = props.editor;

  if (!sourcePlaceholder) {
    throw new Error("SourcePlaceholder can't be undefined.");
  }

  const supportedSourceTypes = sourcePlaceholder.supportedSourceTypes;

  if (!supportedSourceTypes.length) {
    return <NoSupportedSourceTypes />;
  }

  const $handle = SourcePlaceholderHandle(props.handle);

  const sourceResolver = createSourceResolver({
    editor: props.editor,
    sourcePlaceholder,
    handle: props.handle,
    settings: props.settings,
  });

  const unsubscribeFileDrop = props.handle.onFileDrop((file) => {
    const type = detectMediaFileType({ file, supportedSourceTypes });

    if (!type) {
      return;
    }

    sourceResolver.resolveFile(type, file);
  });

  onCleanup(() => {
    unsubscribeFileDrop();
  });

  const errorMessage = () => {
    const state = sourceResolver.status();
    return state.status === "error" ? state.message : null;
  };

  const pickerVisible = () => {
    const { status } = sourceResolver.status();
    return status === "idle" || status === "error";
  };

  return (
    <div
      class={[
        "flex flex-col rounded-lg border border-dashed p-4",
        {
          "border-blue-400 bg-blue-50 dark:bg-blue-950": $handle.dragActive(),
          "border-neutral-300 bg-neutral-50/5 dark:border-neutral-700 dark:bg-neutral-950/5":
            !$handle.dragActive(),
        },
      ]}
    >
      <SourcePicker
        supportedSourceTypes={supportedSourceTypes}
        visible={pickerVisible()}
        errorMessage={errorMessage()}
        onSubmitFile={(type, file) => {
          sourceResolver.resolveFile(type, file);
        }}
        onSubmitUrl={(url) => {
          sourceResolver.resolveUrl(url);
        }}
      />

      <StatusIndicator status={sourceResolver.status()} />
    </div>
  );
};
