import type { RangeXEditor } from "@rangex/editor";
import { type Component, For } from "solid-js";

import type { AppState, UIOptions } from "#context";
import { AppStateContext, EditorContext, UIOptionsContext } from "#context";
import type { ExtensionComponents } from "#extensions";
import type { Toolbar } from "#toolbar";

import { EditorContainer } from "./EditorContainer";

export interface AppProps {
  appState: AppState;
  components: ExtensionComponents;
  uiOptions: UIOptions;
  toolbar: Toolbar | undefined;
  editor: RangeXEditor;
  editorContainer: HTMLDivElement;
}

export const App: Component<AppProps> = (props) => {
  return (
    <EditorContext value={props.editor}>
      <AppStateContext value={props.appState}>
        <UIOptionsContext value={props.uiOptions}>
          <EditorContainer
            toolbar={props.toolbar}
            statusBarComponents={props.components.statusBarComponents}
            editorContainer={props.editorContainer}
          />
          <For each={props.components.floatingComponents}>
            {(FloatingComponent) => <FloatingComponent />}
          </For>
        </UIOptionsContext>
      </AppStateContext>
    </EditorContext>
  );
};
