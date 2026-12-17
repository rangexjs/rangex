import type { CaretMenuQuery } from "@rangex/editor";
import type { Accessor } from "solid-js";

export interface ReactiveCaretMenuPort {
  open: Accessor<boolean>;
  query: Accessor<CaretMenuQuery>;
  activeIndex: Accessor<number>;
  itemCount: Accessor<number>;
}
