import { ToolbarButton } from "#features";
import type { SubToolbar } from "#toolbar";
import { Icon } from "#ui";

interface SubToolbarButtonProps {
  subToolbar: SubToolbar;
  onOpen: () => void;
}

export const SubToolbarButton = (props: SubToolbarButtonProps) => {
  return (
    <span
      role="presentation"
      // Leaves the focus in the text, so the virtual keyboard stays open
      onPointerDown={(event) => event.preventDefault()}
    >
      <ToolbarButton onClick={props.onOpen}>
        <Icon name={props.subToolbar.icon} title={props.subToolbar.label} class="size-4" />
        <Icon name="CaretRight" class="ml-1 size-2" />
      </ToolbarButton>
    </span>
  );
};
