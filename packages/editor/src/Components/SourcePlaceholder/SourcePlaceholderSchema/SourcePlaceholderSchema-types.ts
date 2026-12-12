import type { ComponentSchema } from "../../_Utilities";
import type { sourcePlaceholderDefinition } from "../SourcePlaceholderDefinition";

export interface SourcePlaceholderSchema extends ComponentSchema<
  typeof sourcePlaceholderDefinition.blockComponent.name
> {}

export type CreateSourcePlaceholderSchemaResult = SourcePlaceholderSchema;
