import type { ContentLine, InlineComponent, NestedEditable } from "@rangex/core";

export interface GetMentionPartsParams {
  inlineComponent: InlineComponent;
}

export interface GetMentionPartsResult {
  inline: InlineComponent;
  nestedEditable: NestedEditable;
  contentLine: ContentLine;
}
