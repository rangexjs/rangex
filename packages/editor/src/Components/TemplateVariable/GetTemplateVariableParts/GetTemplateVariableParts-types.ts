import type { ContentLine, InlineComponent, NestedEditable } from "@rangex/core";

export interface GetTemplateVariablePartsParams {
  inlineComponent: InlineComponent;
}

export interface GetTemplateVariablePartsResult {
  inline: InlineComponent;
  nestedEditable: NestedEditable;
  contentLine: ContentLine;
}
