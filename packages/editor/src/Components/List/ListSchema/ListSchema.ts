import { listDefinition } from "../ListDefinition";
import { validateListDraft } from "../ValidateListDraft";
import type { CreateListSchemaResult, ListSchema } from "./ListSchema-types";

/*
 * Creates the List's ComponentSchema, with the snapshot validator that checks the Lists.
 */
export const createListSchema = (): CreateListSchemaResult => {
  const listSchema: ListSchema = {
    name: listDefinition.blockComponent.name,
    validate: ({ componentDraft }) => validateListDraft({ componentDraft }),
  };

  return listSchema;
};
