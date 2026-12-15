import type { CodeBlockPublicHandle } from "@rangex/editor/code-block";

import { createStateAccessor } from "../../../_Utilities";
import type { ReactiveCodeBlockHandle } from "./CodeBlockHandle-types";

export const CodeBlockHandle = (publicHandle: CodeBlockPublicHandle): ReactiveCodeBlockHandle => {
  const handle: ReactiveCodeBlockHandle = {
    language: createStateAccessor(publicHandle.language),
    theme: createStateAccessor(publicHandle.theme),
    isQuickActionsOpen: createStateAccessor(publicHandle.isQuickActionsOpen),
  };

  return handle;
};
