import { createSignal } from "solid-js";

import {
  type EditorLayout,
  EditorLayoutContext,
  type ThemeValue,
  useAppStateContext,
  useEditorContext,
} from "#context";

import { createKeyboardNavigation } from "../_Utilities";
import { EditorArea } from "../EditorArea";
import { EditorToolbar } from "../EditorToolbar";
import { MenuBar } from "../MenuBar";
import { StatusBar } from "../StatusBar";
import type { EditorContainerProps } from "./EditorContainer-types";
import { handleKeyboardNavigation } from "./HandleKeyboardNavigation";

const colorSchemeMap: Record<ThemeValue, string> = {
  light: "light",
  dark: "dark",
  system: "light dark",
};

export const EditorContainer = (props: EditorContainerProps) => {
  const appState = useAppStateContext();
  const editor = useEditorContext();

  const [toolbarHeight, setToolbarHeight] = createSignal(0);

  const keyboardNavigation = createKeyboardNavigation();

  let editorContainer: HTMLDivElement | undefined;

  const editorLayout: EditorLayout = {
    editorContainer: () => {
      if (!editorContainer) {
        throw new Error("EditorContainer can't be undefined.");
      }

      return editorContainer;
    },
  };

  const colorScheme = () => colorSchemeMap[appState.theme()];

  const onKeyDown = (event: KeyboardEvent) => {
    handleKeyboardNavigation({
      event,
      editorContainer: editorLayout.editorContainer(),
      keyboardNavigation,
      editor,
    });
  };

  return (
    <EditorLayoutContext value={editorLayout}>
      <div
        ref={(el) => (editorContainer = el)}
        class="relative grid h-full grid-rows-[auto_var(--rx-toolbar-height)_1fr_auto] overflow-clip rounded-xl border border-neutral-200 bg-white focus-ring dark:border-neutral-800 dark:bg-neutral-950"
        data-color-scheme={appState.theme()}
        style={{ "color-scheme": colorScheme(), "--rx-toolbar-height": `${toolbarHeight()}px` }}
        role="presentation"
        onKeyDown={onKeyDown}
      >
        <MenuBar class="row-start-1" />
        <EditorToolbar
          class="row-start-2 row-end-4"
          onHeightChange={setToolbarHeight}
          keyboardNavigation={keyboardNavigation}
          toolbar={props.toolbar}
        />
        <EditorArea class="isolate row-start-3">{props.editorContainer}</EditorArea>
        <StatusBar class="row-start-4" components={props.statusBarComponents} />
      </div>
    </EditorLayoutContext>
  );
};
