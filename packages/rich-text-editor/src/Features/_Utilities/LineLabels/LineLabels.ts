import type { LineName } from "@rangex/editor/line-handler";

/*
 * How the UI calls each kind of line
 */
export const lineLabels: Record<LineName, string> = {
  p: "Text",
  h1: "Heading 1",
  h2: "Heading 2",
  h3: "Heading 3",
  h4: "Heading 4",
  h5: "Heading 5",
  h6: "Heading 6",
  "accordion-item": "Accordion",
  audio: "Audio",
  "block-quote": "Quote",
  "code-block": "Code block",
  embed: "Embed",
  image: "Image",
  list: "List",
  separator: "Separator",
  "source-placeholder": "Media or embed",
  table: "Table",
  "todo-list": "Todo list",
  video: "Video",
};
