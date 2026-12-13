import type { ComponentSchema } from "#components/_Utilities";
import type { AccordionItemSchema } from "#components/AccordionItem";
import type { AudioSchema } from "#components/Audio";
import type { BlockQuoteSchema } from "#components/BlockQuote";
import type { CodeBlockSchema } from "#components/CodeBlock";
import type { EmbedSchema } from "#components/Embed";
import type { ImageSchema } from "#components/Image";
import type { LinkSchema } from "#components/Link";
import type { ListSchema } from "#components/List";
import type { MentionSchema } from "#components/Mention";
import type { SeparatorSchema } from "#components/Separator";
import type { SourcePlaceholderSchema } from "#components/SourcePlaceholder";
import type { TableSchema } from "#components/Table";
import type { TemplateVariableSchema } from "#components/TemplateVariable";
import type { TodoListSchema } from "#components/TodoList";
import type { VideoSchema } from "#components/Video";

export type AnyComponentSchema =
  | AccordionItemSchema
  | AudioSchema
  | BlockQuoteSchema
  | CodeBlockSchema
  | EmbedSchema
  | ImageSchema
  | LinkSchema
  | ListSchema
  | MentionSchema
  | SeparatorSchema
  | SourcePlaceholderSchema
  | TableSchema
  | TemplateVariableSchema
  | TodoListSchema
  | VideoSchema;

/*
 * Every component's ComponentSchema, keyed by the schema's own name, so a key can't differ from its component's name
 */
export type ComponentSchemaByName = {
  [Schema in AnyComponentSchema as Schema["name"]]: Schema;
};

export type SchemaComponentName = keyof ComponentSchemaByName;

export interface ComponentsStoreParams {
  components: ComponentSchema[];
}
