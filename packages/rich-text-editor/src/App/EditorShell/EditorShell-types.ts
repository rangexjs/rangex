import type { ExtensionStatusBarComponents } from "#extensions";
import type { Toolbar } from "#toolbar";

export interface EditorShellProps {
  toolbar: Toolbar | undefined;
  statusBarComponents: ExtensionStatusBarComponents;
  editorContainer: HTMLDivElement;
}
