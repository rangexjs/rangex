import type { ExtensionStatusBarComponents } from "#extensions";
import type { Toolbar } from "#toolbar";

export interface EditorContainerProps {
  toolbar: Toolbar | undefined;
  statusBarComponents: ExtensionStatusBarComponents;
  editorContainer: HTMLDivElement;
}
