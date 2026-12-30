import { useFindReplaceContext } from "#context";
import { Icon } from "#ui";

import { ToolbarButton } from "../../_Utilities";

export const FindReplaceToolbarButton = () => {
  const findReplaceState = useFindReplaceContext();

  return (
    <span>
      <ToolbarButton
        ref={(el) => findReplaceState.setToolbarButton(el)}
        checked={findReplaceState.isOpen()}
        commandfor={findReplaceState.dialogId}
        command="toggle-popover"
      >
        <Icon name="FindReplace" title="Find and replace" class="size-4" />
      </ToolbarButton>
    </span>
  );
};
