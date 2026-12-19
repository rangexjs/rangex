import { render } from "@solidjs/web";

import { LinkMenu } from "../LinkMenu";
import type { RegisterLinkMenuParams } from "./RegisterLinkMenu-types";

const linkMenuClass =
  "z-20 w-64 overflow-visible rounded-lg border border-neutral-300 bg-white p-2 shadow-md dark:border-neutral-700 dark:bg-neutral-900";

/*
 * Renders a LinkMenu into every link's inline menu element the editor creates.
 */
export const registerLinkMenu = ({ editor }: RegisterLinkMenuParams) => {
  if (!editor.link) {
    throw new Error("Link can't be undefined.");
  }

  editor.link.registerInlineMenuElement((element, { handle }) => {
    element.className = linkMenuClass;

    const dispose = render(
      () => <LinkMenu editor={editor} handle={handle} element={element} />,
      element,
    );

    return () => {
      dispose();
      element.className = "";
    };
  });
};
