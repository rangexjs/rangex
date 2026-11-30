import { useContext } from "solid-js";

import { AppStateContext } from "./AppStateContext";

export const useAppStateContext = () => {
  const value = useContext(AppStateContext);

  if (!value) {
    throw new Error("Value can't be undefined.");
  }

  return value;
};
