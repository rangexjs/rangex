import { useContext } from "solid-js";

import { FindReplaceContext } from "./FindReplaceContext";

export const useFindReplaceContext = () => {
  const value = useContext(FindReplaceContext);

  if (!value) {
    throw new Error("Value can't be undefined.");
  }

  return value;
};
