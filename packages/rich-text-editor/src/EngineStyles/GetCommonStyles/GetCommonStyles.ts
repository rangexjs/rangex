import { Colors, EngineGlobalStyles } from "../Base";
import {
  AccordionItem,
  Audio,
  BlockQuote,
  CodeBlock,
  Component,
  Embed,
  Image,
  Link,
  List,
  Mention,
  Separator,
  Source,
  Table,
  TemplateVariable,
  TodoList,
  Video,
} from "../Components";
import { ContentLine, GlyphFormatter, RootEditable } from "../EditorElements";

/*
 * Builds the style text shared by the live editor and rendered snapshot output. Editor-only rules sit behind
 * `@container style(--rx-mode: editor)`.
 */
export const getCommonStyles = () => {
  const base = Colors + EngineGlobalStyles;

  const components =
    AccordionItem +
    Audio +
    BlockQuote +
    CodeBlock +
    Component +
    Embed +
    Image +
    Link +
    List +
    Mention +
    Separator +
    Source +
    Table +
    TemplateVariable +
    TodoList +
    Video;

  const editorElements = ContentLine + GlyphFormatter + RootEditable;

  const commonStyles = base + components + editorElements;

  return commonStyles;
};
