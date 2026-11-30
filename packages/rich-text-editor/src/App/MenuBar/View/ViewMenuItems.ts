import type { MenuItem } from "../_Utilities";
import type { CreateViewMenuItemsParams } from "./ViewMenuItems-types";

export const createViewMenuItems = ({ appState }: CreateViewMenuItemsParams): MenuItem[] => [
  {
    type: "submenu",
    label: "Theme",
    items: [
      {
        type: "button",
        label: "Light",
        checked: () => appState.theme() === "light",
        onClick: () => appState.setTheme("light"),
      },
      {
        type: "button",
        label: "Dark",
        checked: () => appState.theme() === "dark",
        onClick: () => appState.setTheme("dark"),
      },
      {
        type: "button",
        label: "System",
        checked: () => appState.theme() === "system",
        onClick: () => appState.setTheme("system"),
      },
    ],
  },
];
