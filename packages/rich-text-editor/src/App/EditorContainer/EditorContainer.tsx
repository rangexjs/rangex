import { createSignal } from "solid-js";

import { type ThemeValue, useAppStateContext, useEditorContext } from "#context";

import { EditorArea } from "../EditorArea";
import { EditorToolbar } from "../EditorToolbar";
import { MenuBar } from "../MenuBar";
import { StatusBar } from "../StatusBar";
import type { EditorContainerProps } from "./EditorContainer-types";
import { handleFocusShortcuts } from "./HandleFocusShortcuts";

const colorSchemeMap: Record<ThemeValue, string> = {
  light: "light",
  dark: "dark",
  system: "light dark",
};

export const EditorContainer = (props: EditorContainerProps) => {
  const appState = useAppStateContext();
  const editor = useEditorContext();

  const [toolbarHeight, setToolbarHeight] = createSignal(0);

  let toolbar: HTMLDivElement | undefined;

  const colorScheme = () => colorSchemeMap[appState.theme()];

  const onKeyDown = (event: KeyboardEvent) => {
    if (!toolbar) {
      throw new Error("Toolbar can't be undefined.");
    }

    handleFocusShortcuts({ event, toolbar, editor });
  };

  return (
    <div
      class="relative grid h-full grid-rows-[auto_var(--rx-toolbar-height)_1fr_auto] overflow-clip rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950"
      data-color-scheme={appState.theme()}
      style={{ "color-scheme": colorScheme(), "--rx-toolbar-height": `${toolbarHeight()}px` }}
      role="presentation"
      onKeyDown={onKeyDown}
    >
      <MenuBar class="row-start-1" />
      <EditorToolbar
        ref={(el) => (toolbar = el)}
        class="row-start-2 row-end-4"
        onHeightChange={setToolbarHeight}
        toolbar={props.toolbar}
      />
      <EditorArea class="isolate row-start-3">{props.editorContainer}</EditorArea>
      <StatusBar class="row-start-4" components={props.statusBarComponents} />
    </div>
  );
};
