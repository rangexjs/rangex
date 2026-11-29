export interface CreateEditorStyleParams {
  containerStyles: string;
}

export interface CreateEditorStyleResult {
  editorStyle: CSSStyleSheet;
  cleanup: () => void;
}
