import {
  createContentLine,
  createFormattableTexts,
  createInlineComponent,
  createNestedEditable,
} from "@rangex/core";

import { templateVariableDefinition } from "../TemplateVariableDefinition";
import { createTemplateVariableStorage } from "../TemplateVariableStorage";
import type {
  CreateTemplateVariableParams,
  CreateTemplateVariableResult,
} from "./CreateTemplateVariable-types";

/*
 * Builds an inline template variable component for the given field. Its NestedEditable allows no formatting and no
 * components, so it only holds the display text's FormattableTexts.
 */
export const createTemplateVariable = ({
  fieldName,
  displayText,
}: CreateTemplateVariableParams): CreateTemplateVariableResult => {
  return createInlineComponent({
    ...templateVariableDefinition.inlineComponent,
    customStorage: createTemplateVariableStorage({ fieldName }),
    childNodes: [
      createNestedEditable({
        ...templateVariableDefinition.nestedEditable,
        childNodes: [
          createContentLine({
            localName: "span",
            childNodes: [...createFormattableTexts({ data: displayText })],
          }),
        ],
      }),
    ],
  });
};
