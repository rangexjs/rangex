import type { ToolbarButtonsLayout } from "#constants";
import type { ExtensionStatusBarComponents, ExtensionToolbarButtons } from "#extensions";

export interface EditorContainerProps {
  toolbarButtonsLayout: ToolbarButtonsLayout;
  toolbarButtons: ExtensionToolbarButtons;
  statusBarComponents: ExtensionStatusBarComponents;
  editorContainer: HTMLDivElement;
}
