import type { TemplateVariablePublicHandle } from "@rangex/editor/template-variable";

import { createStateAccessor } from "../../../_Utilities";
import type { ReactiveTemplateVariableHandle } from "./TemplateVariableHandle-types";

export const TemplateVariableHandle = (
  publicHandle: TemplateVariablePublicHandle,
): ReactiveTemplateVariableHandle => {
  const handle: ReactiveTemplateVariableHandle = {
    fieldName: createStateAccessor(publicHandle.fieldName),
    displayText: createStateAccessor(publicHandle.displayText),
    quickActionsOpen: createStateAccessor(publicHandle.quickActionsOpen),
  };

  return handle;
};
