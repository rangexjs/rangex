import { createAccordionItemSchema } from "@rangex/rich-text-editor/accordion-item";
import { createAudioSchema } from "@rangex/rich-text-editor/audio";
import { createBlockQuoteSchema } from "@rangex/rich-text-editor/block-quote";
import { createCodeBlockSchema } from "@rangex/rich-text-editor/code-block";
import { createEmbedSchema } from "@rangex/rich-text-editor/embed";
import { createImageSchema } from "@rangex/rich-text-editor/image";
import { createLinkSchema } from "@rangex/rich-text-editor/link";
import { createListSchema } from "@rangex/rich-text-editor/list";
import { createMentionSchema } from "@rangex/rich-text-editor/mention";
import { configureSanitizer, type SanitizerPolicy } from "@rangex/rich-text-editor/sanitizer";
import { createSeparatorSchema } from "@rangex/rich-text-editor/separator";
import type { SnapshotSchema } from "@rangex/rich-text-editor/snapshot";
import { createSourcePlaceholderSchema } from "@rangex/rich-text-editor/source-placeholder";
import { createTableSchema } from "@rangex/rich-text-editor/table";
import { createTemplateVariableSchema } from "@rangex/rich-text-editor/template-variable";
import { createTodoListSchema } from "@rangex/rich-text-editor/todo-list";
import { createVideoSchema } from "@rangex/rich-text-editor/video";

import { embedAttrValidators } from "../ExtensionSettings";

const sanitizerPolicies: SanitizerPolicy[] = [];

configureSanitizer(...sanitizerPolicies);

export const snapshotSchema: SnapshotSchema = {
  limits: {
    maxDepth: 100,
    maxNodeCount: 50_000,
    maxTextLength: 100_000,
  },
  root: { types: ["rich-text"] },
  components: [
    createAccordionItemSchema(),
    createAudioSchema(),
    createBlockQuoteSchema(),
    createCodeBlockSchema(),
    createEmbedSchema({ attrValidators: embedAttrValidators }),
    createSourcePlaceholderSchema(),
    createImageSchema(),
    createLinkSchema(),
    createListSchema(),
    createMentionSchema(),
    createSeparatorSchema(),
    createTableSchema(),
    createTemplateVariableSchema(),
    createTodoListSchema(),
    createVideoSchema(),
  ],
};
