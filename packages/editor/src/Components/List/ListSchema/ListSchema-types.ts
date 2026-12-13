import type { ComponentSchema } from "../../_Utilities";
import type { listDefinition } from "../ListDefinition";

export interface ListSchema extends ComponentSchema<typeof listDefinition.blockComponent.name> {}

export type CreateListSchemaResult = ListSchema;
