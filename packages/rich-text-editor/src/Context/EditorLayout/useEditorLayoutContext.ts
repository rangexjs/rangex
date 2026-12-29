import { useContext } from "solid-js";

import { EditorLayoutContext } from "./EditorLayoutContext";

export const useEditorLayoutContext = () => {
  const value = useContext(EditorLayoutContext);

  if (!value) {
    throw new Error("Value can't be undefined.");
  }

  return value;
};
