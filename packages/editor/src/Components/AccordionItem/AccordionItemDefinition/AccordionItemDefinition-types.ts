import type { BlockComponentDefinition, NestedEditableDefinition } from "../../_Utilities";

export interface AccordionItemDefinition {
  blockComponent: BlockComponentDefinition;
  summaryNestedEditable: NestedEditableDefinition;
  bodyNestedEditable: NestedEditableDefinition;
}
