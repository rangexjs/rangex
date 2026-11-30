import { ReadOnly } from "@rangex/solid";

import { useAppStateContext, useEditorContext } from "#context";
import { Icon } from "#ui";

import { ToolbarButton } from "../../_Utilities";

export const ReadOnlyToolbarButton = () => {
  const editor = useEditorContext();
  const appState = useAppStateContext();
  const { readOnly } = editor;

  if (!readOnly) {
    throw new Error("ReadOnly can't be undefined.");
  }

  const $readOnly = ReadOnly(readOnly);

  const onClick = () => {
    readOnly.toggle({});
  };

  return (
    <span>
      <ToolbarButton
        checked={$readOnly.isEnabled()}
        disabled={appState.isLocked()}
        onClick={onClick}
        aria-pressed={`${$readOnly.isEnabled()}`}
      >
        <Icon name="LockSimple" title="Read only" class="size-4" />
      </ToolbarButton>
    </span>
  );
};
