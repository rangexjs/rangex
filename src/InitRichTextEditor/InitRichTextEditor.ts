import { createRichTextEditor, type Extension } from "@rangex/rich-text-editor";
import { AccordionItem } from "@rangex/rich-text-editor/accordion-item";
import { Audio } from "@rangex/rich-text-editor/audio";
import { BlockQuote } from "@rangex/rich-text-editor/block-quote";
import { CharacterCount } from "@rangex/rich-text-editor/character-count";
import { CodeBlock } from "@rangex/rich-text-editor/code-block";
import { CommandMenu } from "@rangex/rich-text-editor/command-menu";
import { Embed } from "@rangex/rich-text-editor/embed";
import { Emoji } from "@rangex/rich-text-editor/emoji";
import { FindReplace } from "@rangex/rich-text-editor/find-replace";
import { Formatting } from "@rangex/rich-text-editor/formatting";
import { Image } from "@rangex/rich-text-editor/image";
import { LineHandler } from "@rangex/rich-text-editor/line-handler";
import { Link } from "@rangex/rich-text-editor/link";
import { List } from "@rangex/rich-text-editor/list";
import { Markdown } from "@rangex/rich-text-editor/markdown";
import { Mention } from "@rangex/rich-text-editor/mention";
import { ReadOnly } from "@rangex/rich-text-editor/read-only";
import { Separator } from "@rangex/rich-text-editor/separator";
import { Shortcuts } from "@rangex/rich-text-editor/shortcuts";
import type { StoredSnapshot } from "@rangex/rich-text-editor/snapshot";
import { SourcePlaceholder } from "@rangex/rich-text-editor/source-placeholder";
import { Symbols } from "@rangex/rich-text-editor/symbols";
import { Table } from "@rangex/rich-text-editor/table";
import { TemplateVariable } from "@rangex/rich-text-editor/template-variable";
import { TodoList } from "@rangex/rich-text-editor/todo-list";
import { defaultToolbar } from "@rangex/rich-text-editor/toolbar";
import { UndoRedo } from "@rangex/rich-text-editor/undo-redo";
import { Video } from "@rangex/rich-text-editor/video";

import storedSnapshot from "../DemoData/Demo.json" with { type: "json" };
import { resolvePlaceholder } from "../EditorSettings";
import {
  codeBlockSettings,
  codeBlockUISettings,
  formattingUISettings,
  markdownSettings,
  mentionUISettings,
  sourcePlaceholderUISettings,
  templateVariableSettings,
  templateVariableUISettings,
} from "../ExtensionSettings";
import { snapshotSchema } from "../SnapshotSchema";

const licenseKey =
  "eyJ2IjoxLCJraWQiOiJ0ZXN0LTEiLCJjaWQiOiI5NjFiN2FmMS05NTdhLTRiNmMtYjQ2OS0wMjM1MDdkZmQxZDQiLCJ0aWVyIjoiZnJlZSIsImlzc3VlZCI6IjIwMjYtMTAtMDIiLCJleHBpcmVzIjoiMjAyNy0wNC0wMiJ9.j3XyNzZIObuMhOJEBD1C13i1bHtP9-PQ8rUQ1atZQniT8dtEC55GsFB9ENSaX_U92G4l_SlZJOiHB4kzsRWHAw";

export const initRichTextEditor = () => {
  const extensions: Extension[] = [
    AccordionItem({}),
    Audio({}),
    BlockQuote({}),
    CharacterCount({}),
    Embed({}),
    Emoji({}),
    SourcePlaceholder({}, sourcePlaceholderUISettings),
    FindReplace({}),
    Formatting({}, formattingUISettings),
    CodeBlock(codeBlockSettings, codeBlockUISettings),
    CommandMenu({}),
    Image({}),
    LineHandler({}),
    Link({}),
    List({}),
    Markdown(markdownSettings),
    Mention({}, mentionUISettings),
    ReadOnly({}),
    Separator({}),
    Shortcuts({}),
    Symbols({}),
    Table({}),
    TemplateVariable(templateVariableSettings, templateVariableUISettings),
    TodoList({}),
    UndoRedo({}),
    Video({}),
  ];

  const snapshot = (() => {
    try {
      const snap = localStorage.getItem("snapshot");

      if (snap) {
        return JSON.parse(snap);
      }
      throw new Error("");
    } catch {
      return storedSnapshot;
    }
  })();

  const { richTextEditor } = createRichTextEditor({
    licenseKey,
    storedSnapshot: snapshot as StoredSnapshot,
    snapshotSchema,
    extensions,
    toolbar: defaultToolbar,
    placeholder: resolvePlaceholder,
  });

  // @ts-expect-error
  window.addSnapshot = () => {
    const snap = richTextEditor.createStoredSnapshot();
    localStorage.setItem("snapshot", JSON.stringify(snap));
  };

  // @ts-expect-error
  window.removeSnapshot = () => {
    localStorage.removeItem("snapshot");
  };

  return richTextEditor;
};
