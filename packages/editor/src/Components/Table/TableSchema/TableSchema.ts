import { resolveTableLimits, tableDefinition } from "../TableDefinition";
import { createTableAttrValidators } from "../TableDOMAttrs";
import { validateTableDraft } from "../ValidateTableDraft";
import type {
  CreateTableSchemaParams,
  CreateTableSchemaResult,
  TableSchema,
} from "./TableSchema-types";

/*
 * Creates the Table's ComponentSchema: its size limits (see resolveTableLimits), its cells' attribute validators (see
 * createTableAttrValidators), and the snapshot validator that checks the Tables by both.
 */
export const createTableSchema = (
  params: CreateTableSchemaParams = {},
): CreateTableSchemaResult => {
  const limits = resolveTableLimits(params);

  const tableAttrValidators = createTableAttrValidators({});

  const tableSchema: TableSchema = {
    name: tableDefinition.blockComponent.name,
    attrValidators: tableAttrValidators,
    limits,
    validate: ({ componentDraft }) =>
      validateTableDraft({ componentDraft, attrValidators: tableAttrValidators, limits }),
  };

  return tableSchema;
};
