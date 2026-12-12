import type { ComponentSchema } from "../../_Utilities";
import type { separatorDefinition } from "../SeparatorDefinition";

export interface SeparatorSchema extends ComponentSchema<
  typeof separatorDefinition.blockComponent.name
> {}

export type CreateSeparatorSchemaResult = SeparatorSchema;
