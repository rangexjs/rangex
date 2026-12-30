import type { ExtensionDialogComponents, ExtensionStatusBarComponents } from "#extensions";
import type { Toolbar } from "#toolbar";

export interface EditorShellProps {
  toolbar: Toolbar | undefined;
  dialogComponents: ExtensionDialogComponents;
  statusBarComponents: ExtensionStatusBarComponents;
  editorContainer: HTMLDivElement;
}
