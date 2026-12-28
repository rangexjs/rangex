import { ToolbarButton } from "#features";
import type { SubToolbar } from "#toolbar";
import { Icon } from "#ui";
import { isKeyboardClick } from "#utilities";

export interface VisibleSubToolbar {
  subToolbar: SubToolbar;
  button: HTMLElement;
}

export interface OpenSubToolbarParams extends VisibleSubToolbar {
  focusVisible: boolean;
}

interface SubToolbarButtonProps {
  subToolbar: SubToolbar;
  onOpen: (params: OpenSubToolbarParams) => void;
}

export const SubToolbarButton = (props: SubToolbarButtonProps) => {
  const onClick = (event: MouseEvent) => {
    const { currentTarget } = event;

    if (!(currentTarget instanceof HTMLElement)) {
      throw new Error("CurrentTarget's type is invalid.");
    }

    props.onOpen({
      subToolbar: props.subToolbar,
      button: currentTarget,
      focusVisible: isKeyboardClick(event),
    });
  };

  return (
    <span
      role="presentation"
      // Leaves the focus in the text, so the virtual keyboard stays open
      onPointerDown={(event) => event.preventDefault()}
    >
      <ToolbarButton onClick={onClick}>
        <Icon name={props.subToolbar.icon} title={props.subToolbar.label} class="size-4" />
        <Icon name="CaretRight" class="ml-1 size-2" />
      </ToolbarButton>
    </span>
  );
};
