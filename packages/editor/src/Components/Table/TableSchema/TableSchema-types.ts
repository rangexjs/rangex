import type { ComponentSchema } from "../../_Utilities";
import type { tableDefinition, TableLimits, TableLimitsParams } from "../TableDefinition";
import type { TableAttrValidators } from "../TableDOMAttrs";

export interface TableSchema extends ComponentSchema<typeof tableDefinition.blockComponent.name> {
  attrValidators: TableAttrValidators;
  limits: TableLimits;
}

export interface CreateTableSchemaParams extends TableLimitsParams {}

export type CreateTableSchemaResult = TableSchema;
