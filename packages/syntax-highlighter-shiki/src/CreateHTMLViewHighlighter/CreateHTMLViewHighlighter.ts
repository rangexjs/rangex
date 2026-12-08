import type { HighlightCodeFn } from "@rangex/editor/code-block";
import { createHighlighterCore } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";

import { tokenizeCode } from "../_Utilities";
import type { CreateHTMLViewHighlighterParams } from "./CreateHTMLViewHighlighter-types";

/*
 * Loads the given languages/themes once, then resolves to a synchronous `highlightCode` function for
 * `createHTMLView`. Highlighting runs on the calling thread without a worker, so it can be used on the server.
 * `langs`/`themes` take the same inputs as `initEditorHighlighterWorker` (e.g. lazy
 * `() => import("shiki/langs/typescript.mjs")` loaders), so both can be fed from one list of definitions.
 *
 * If the requested language/theme wasn't among the loaded `langs`/`themes`, Shiki throws — that's caught here and
 * answered with `null`, which leaves the code block unhighlighted.
 */
export const createHTMLViewHighlighter = async ({
  langs,
  themes,
}: CreateHTMLViewHighlighterParams): Promise<HighlightCodeFn> => {
  const highlighter = await createHighlighterCore({
    langs,
    themes,
    engine: createJavaScriptRegexEngine(),
  });

  const highlightCode: HighlightCodeFn = ({ lines, language, theme }) => {
    try {
      return tokenizeCode({ highlighter, lines, language, theme });
    } catch (error) {
      console.warn(
        `[syntax-highlighter-shiki] Failed to highlight language "${language}" with theme "${theme.light}"/"${theme.dark}".`,
        error,
      );
      return null;
    }
  };

  return highlightCode;
};
