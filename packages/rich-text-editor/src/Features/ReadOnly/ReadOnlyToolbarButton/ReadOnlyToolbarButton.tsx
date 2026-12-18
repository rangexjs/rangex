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
    const enabled = readOnly.enabled.get();

    readOnly.enabled.set(!enabled);
  };

  return (
    <span>
      <ToolbarButton
        checked={$readOnly.enabled()}
        disabled={appState.locked()}
        onClick={onClick}
        aria-pressed={`${$readOnly.enabled()}`}
      >
        <Icon name="LockSimple" title="Read only" class="size-4" />
      </ToolbarButton>
    </span>
  );
};
