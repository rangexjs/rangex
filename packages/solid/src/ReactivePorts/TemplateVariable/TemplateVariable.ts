import type { TemplateVariablePublicPort } from "@rangex/editor/template-variable";

import { createStateAccessor, type PreserveUndefined } from "../../_Utilities";
import { CaretMenu } from "../_Utilities";
import type { ReactiveTemplateVariablePort } from "./TemplateVariable-types";

export const TemplateVariable = <T extends TemplateVariablePublicPort | undefined>(
  publicPort: T,
): PreserveUndefined<T, ReactiveTemplateVariablePort> => {
  if (!publicPort) {
    return undefined as PreserveUndefined<T, ReactiveTemplateVariablePort>;
  }

  const port: ReactiveTemplateVariablePort = {
    caretMenu: CaretMenu(publicPort.caretMenu),
    canInsert: createStateAccessor(publicPort.canInsert),
    fields: createStateAccessor(publicPort.fields),
  };

  return port as PreserveUndefined<T, ReactiveTemplateVariablePort>;
};
