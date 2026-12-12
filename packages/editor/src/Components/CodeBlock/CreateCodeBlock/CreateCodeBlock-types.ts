import type { BlockComponentLine, Line } from "@rangex/core";

import type { CodeBlockTheme } from "../CodeBlockStorage";

export interface CreateCodeBlockParams {
  language: string | null;
  theme: CodeBlockTheme | null;
  childNodes?: Line[];
}

export interface CreateCodeBlockResult extends BlockComponentLine {}
