import { createSignal, For } from "solid-js";

import {
  type EditorLayout,
  EditorLayoutContext,
  FindReplaceContext,
  type ThemeValue,
  useAppStateContext,
  useEditorContext,
} from "#context";

import { createFindReplaceState, createKeyboardNavigation } from "../_Utilities";
import { EditorArea } from "../EditorArea";
import { EditorToolbar } from "../EditorToolbar";
import { MenuBar } from "../MenuBar";
import { StatusBar } from "../StatusBar";
import type { EditorShellProps } from "./EditorShell-types";
import { handleKeyboardNavigation } from "./HandleKeyboardNavigation";

const colorSchemeMap: Record<ThemeValue, string> = {
  light: "light",
  dark: "dark",
  system: "light dark",
};

export const EditorShell = (props: EditorShellProps) => {
  const appState = useAppStateContext();
  const editor = useEditorContext();

  const [toolbarHeight, setToolbarHeight] = createSignal(0);

  const keyboardNavigation = createKeyboardNavigation();
  const findReplaceState = createFindReplaceState();

  let editorShell: HTMLDivElement | undefined;

  const editorLayout: EditorLayout = {
    editorShell: () => {
      if (!editorShell) {
        throw new Error("EditorShell can't be undefined.");
      }

      return editorShell;
    },
  };

  const colorScheme = () => colorSchemeMap[appState.theme()];

  const onKeyDown = (event: KeyboardEvent) => {
    handleKeyboardNavigation({
      event,
      editorShell: editorLayout.editorShell(),
      keyboardNavigation,
      editor,
    });
  };

  return (
    <EditorLayoutContext value={editorLayout}>
      <FindReplaceContext value={findReplaceState}>
        <div
          ref={(el) => (editorShell = el)}
          class="relative isolate grid h-full grid-rows-[auto_var(--rx-toolbar-height)_1fr_auto] overflow-clip rounded-xl border border-neutral-200 bg-white focus-ring dark:border-neutral-800 dark:bg-neutral-950"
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
          <EditorArea class="row-start-3">{props.editorContainer}</EditorArea>
          <StatusBar class="row-start-4" components={props.statusBarComponents} />
          <div class="contents">
            <For each={props.dialogComponents}>{(DialogComponent) => <DialogComponent />}</For>
          </div>
        </div>
      </FindReplaceContext>
    </EditorLayoutContext>
  );
};
