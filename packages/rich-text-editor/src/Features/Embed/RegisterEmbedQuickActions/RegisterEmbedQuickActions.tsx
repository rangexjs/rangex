import { render } from "@solidjs/web";

import { EmbedQuickActions } from "../EmbedQuickActions";
import type { RegisterEmbedQuickActionsParams } from "./RegisterEmbedQuickActions-types";

/*
 * Renders an EmbedQuickActions into every embed's quick actions element the editor creates.
 */
export const registerEmbedQuickActions = ({ editor }: RegisterEmbedQuickActionsParams) => {
  if (!editor.embed) {
    throw new Error("Embed can't be undefined.");
  }

  editor.embed.registerQuickActionsElement((element, { handle }) => {
    const dispose = render(() => <EmbedQuickActions editor={editor} handle={handle} />, element);

    return () => {
      dispose();
    };
  });
};
