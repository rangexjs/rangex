import type { BlockComponentPlacement } from "#engine-links";

import type { CodeBlockTheme } from "../CodeBlockStorage";
import type { GetCodeBlockPartsResult } from "../GetCodeBlockParts";

export interface InsertCodeBlockParams {
  blockComponentPlacement: BlockComponentPlacement;
  language: string | null;
  theme: CodeBlockTheme | null;
}

export type InsertCodeBlockResult = GetCodeBlockPartsResult;
