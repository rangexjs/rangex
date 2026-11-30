import { createUniqueId } from "solid-js";

import { useAppStateContext } from "#context";

import { Menu, MenuBarButton } from "../_Utilities";
import { createViewMenuItems } from "./ViewMenuItems";

export const ViewMenu = () => {
  const appState = useAppStateContext();

  const popoverId = createUniqueId();

  const items = createViewMenuItems({ appState });

  return (
    <span>
      <MenuBarButton commandfor={popoverId} command="toggle-popover">
        View
      </MenuBarButton>
      <Menu popoverId={popoverId} mainPopoverId={popoverId} items={items} />
    </span>
  );
};
