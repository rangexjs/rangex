import type { ComponentSchema } from "../../_Utilities";
import type { blockQuoteDefinition } from "../BlockQuoteDefinition";

export interface BlockQuoteSchema extends ComponentSchema<
  typeof blockQuoteDefinition.blockComponent.name
> {}

export type CreateBlockQuoteSchemaResult = BlockQuoteSchema;
