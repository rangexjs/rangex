import { type ThemeValue, useAppStateContext } from "#context";

import { EditorArea } from "../EditorArea";
import { EditorToolbar } from "../EditorToolbar";
import { MenuBar } from "../MenuBar";
import { MobileBar } from "../MobileBar";
import { StatusBar } from "../StatusBar";
import type { EditorContainerProps } from "./EditorContainer-types";

const colorSchemeMap: Record<ThemeValue, string> = {
  light: "light",
  dark: "dark",
  system: "light dark",
};

export const EditorContainer = (props: EditorContainerProps) => {
  const appState = useAppStateContext();

  const colorScheme = () => colorSchemeMap[appState.theme()];

  return (
    <div
      class="grid h-full grid-rows-[auto_auto_1fr_auto] overflow-clip rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950"
      data-color-scheme={appState.theme()}
      style={{ "color-scheme": colorScheme() }}
    >
      <MenuBar class="row-start-1" />
      <EditorToolbar
        class="row-start-2"
        toolbarButtonsLayout={props.toolbarButtonsLayout}
        toolbarButtons={props.toolbarButtons}
      />
      <EditorArea class="row-start-3">{props.editorContainer}</EditorArea>
      <StatusBar class="row-start-4" components={props.statusBarComponents} />
      <MobileBar editorContainer={props.editorContainer} />
    </div>
  );
};
