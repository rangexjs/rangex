import { render } from "@solidjs/web";

import { CodeBlockQuickActions } from "../CodeBlockQuickActions";
import type { RegisterCodeBlockQuickActionsParams } from "./RegisterCodeBlockQuickActions-types";

/*
 * Renders a CodeBlockQuickActions into every code block's quick actions element the editor creates, with the given
 * options.
 */
export const registerCodeBlockQuickActions = ({
  editor,
  options,
}: RegisterCodeBlockQuickActionsParams) => {
  if (!editor.codeBlock) {
    throw new Error("CodeBlock can't be undefined.");
  }

  editor.codeBlock.registerQuickActionsElement((element, { handle }) => {
    const dispose = render(
      () => <CodeBlockQuickActions editor={editor} handle={handle} options={options} />,
      element,
    );

    return () => {
      dispose();
    };
  });
};
