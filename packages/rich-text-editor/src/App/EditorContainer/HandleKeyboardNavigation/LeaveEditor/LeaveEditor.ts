interface LeaveEditorParams {
  editorContainer: HTMLElement;
}

/*
 * Makes the browser skip everything in the editor while it handles the current Tab press.
 */
export const leaveEditor = ({ editorContainer }: LeaveEditorParams) => {
  const children = [...editorContainer.children].filter((child) => child instanceof HTMLElement);

  for (const child of children) {
    child.inert = true;
  }

  setTimeout(() => {
    for (const child of children) {
      child.inert = false;
    }
  });
};
