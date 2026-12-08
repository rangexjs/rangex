import type { CaretMenuPublicPort } from "@rangex/editor";
import { createSignal, onCleanup } from "solid-js";

import type { ReactiveCaretMenuPort } from "./CaretMenu-types";

export const CaretMenu = (publicPort: CaretMenuPublicPort): ReactiveCaretMenuPort => {
  const [query, setQuery] = createSignal(publicPort.query);
  const [activeIndex, setActiveIndex] = createSignal(publicPort.activeIndex);

  onCleanup(publicPort.onQueryUpdate(setQuery));
  onCleanup(publicPort.onActiveIndexUpdate(setActiveIndex));

  const port: ReactiveCaretMenuPort = {
    query,
    activeIndex,
  };

  return port;
};
