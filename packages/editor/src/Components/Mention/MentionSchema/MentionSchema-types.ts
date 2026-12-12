import type { ValidateStorageFn } from "#draft-validation";

import type { ComponentSchema } from "../../_Utilities";
import type { mentionDefinition } from "../MentionDefinition";
import type { MentionStorage } from "../MentionStorage";

export interface MentionSchema extends ComponentSchema<
  typeof mentionDefinition.inlineComponent.name
> {}

export interface CreateMentionSchemaParams {
  validateStorage?: ValidateStorageFn<MentionStorage>;
}

export type CreateMentionSchemaResult = MentionSchema;
