import type { GlyphFormatterDraft } from "@rangex/core";

import type { ValidateComponentResult } from "#draft-validation";

export interface ValidateGlyphFormatterParams {
  glyphFormatterDraft: GlyphFormatterDraft;
}

export type ValidateGlyphFormatterResult = ValidateComponentResult;
