import { mentionDefinition } from "../MentionDefinition";
import { validateMentionDraft } from "../ValidateMentionDraft";
import type {
  CreateMentionSchemaParams,
  CreateMentionSchemaResult,
  MentionSchema,
} from "./MentionSchema-types";

/*
 * Creates the Mention's ComponentSchema, with the snapshot validator that checks the Mentions and resolves their
 * storage by the given validateStorage.
 */
export const createMentionSchema = ({
  validateStorage,
}: CreateMentionSchemaParams = {}): CreateMentionSchemaResult => {
  const mentionSchema: MentionSchema = {
    name: mentionDefinition.inlineComponent.name,
    validate: ({ componentDraft }) => validateMentionDraft({ componentDraft, validateStorage }),
  };

  return mentionSchema;
};
