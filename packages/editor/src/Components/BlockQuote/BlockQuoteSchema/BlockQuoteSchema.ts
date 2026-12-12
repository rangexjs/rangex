import { blockQuoteDefinition } from "../BlockQuoteDefinition";
import { validateBlockQuoteDraft } from "../ValidateBlockQuoteDraft";
import type { BlockQuoteSchema, CreateBlockQuoteSchemaResult } from "./BlockQuoteSchema-types";

/*
 * Creates the BlockQuote's ComponentSchema, with the snapshot validator that checks the BlockQuotes.
 */
export const createBlockQuoteSchema = (): CreateBlockQuoteSchemaResult => {
  const blockQuoteSchema: BlockQuoteSchema = {
    name: blockQuoteDefinition.blockComponent.name,
    validate: ({ componentDraft }) => validateBlockQuoteDraft({ componentDraft }),
  };

  return blockQuoteSchema;
};
