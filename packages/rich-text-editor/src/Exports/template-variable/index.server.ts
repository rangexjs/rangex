import type { TemplateVariable as TemplateVariableExtension } from "#extensions";

import { createServerExtension } from "../../ServerStubs";

export const TemplateVariable: typeof TemplateVariableExtension = createServerExtension;
export type {
  CreateTemplateVariableSchemaParams,
  TemplateVariableSchema,
} from "@rangex/editor/template-variable";
export { createTemplateVariableSchema } from "@rangex/editor/template-variable";
