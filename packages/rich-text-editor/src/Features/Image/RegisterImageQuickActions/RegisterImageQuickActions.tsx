import { render } from "@solidjs/web";

import { ImageQuickActions } from "../ImageQuickActions";
import type { RegisterImageQuickActionsParams } from "./RegisterImageQuickActions-types";

/*
 * Renders an ImageQuickActions into every image's quick actions element the editor creates.
 */
export const registerImageQuickActions = ({ editor }: RegisterImageQuickActionsParams) => {
  if (!editor.image) {
    throw new Error("Image can't be undefined.");
  }

  editor.image.registerQuickActionsElement((element, { handle }) => {
    const dispose = render(() => <ImageQuickActions editor={editor} handle={handle} />, element);

    return () => {
      dispose();
    };
  });
};
