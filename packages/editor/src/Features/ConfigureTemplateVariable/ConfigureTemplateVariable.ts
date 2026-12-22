import {
  validateTemplateVariableFieldValue,
  validateTemplateVariableParams,
  validateTemplateVariablePartialParams,
} from "#components/TemplateVariable";
import { getRootStorage } from "#root";
import { createEmitter } from "#utilities";

import { handleCaretMenuAppearance, handleCaretMenuNavigation } from "../_Utilities";
import { getTemplateVariableQuery } from "./_Utilities";
import type { ConfigureTemplateVariableParams } from "./ConfigureTemplateVariable-types";
import { handleTemplateVariableFieldsState } from "./HandleTemplateVariableFieldsState";
import { handleTemplateVariableInitialization } from "./HandleTemplateVariableInitialization";
import { handleTemplateVariableInsertion } from "./HandleTemplateVariableInsertion";
import { handleTemplateVariablePlacementState } from "./HandleTemplateVariablePlacementState";
import { handleTemplateVariableSelect } from "./HandleTemplateVariableSelect";
import { handleTemplateVariableUpdate } from "./HandleTemplateVariableUpdate";
import { watchTemplateVariableHandles } from "./WatchTemplateVariableHandles";

/*
 * Wires up the template variable feature: the validators, initial values, the fields and placement states, insertion,
 * value updates, caret-menu selection, the caret menu's appearance while typing a {{query, and a handle for every
 * template variable with its states, unwrap and quick actions. Returns a cleanup function.
 */
export const configureTemplateVariable = ({
  configPort,
  editorAPI,
  editorStore,
}: ConfigureTemplateVariableParams) => {
  const { rootEditable } = editorAPI;

  configPort.registerValidate(({ fieldName }) => {
    const { templateVariable: storage } = getRootStorage({ rootEditable });

    const mismatches = validateTemplateVariableParams({
      fieldName,
      fieldsConfig: configPort.fieldsConfig,
      storage,
    });

    return mismatches;
  });

  configPort.registerValidatePartial(({ fieldName }) => {
    const { templateVariable: storage } = getRootStorage({ rootEditable });

    const mismatches = validateTemplateVariablePartialParams({
      fieldName,
      fieldsConfig: configPort.fieldsConfig,
      storage,
    });

    return mismatches;
  });

  configPort.registerValidateFieldValue((value) => validateTemplateVariableFieldValue({ value }));

  const fieldsChangeEmitter = createEmitter<() => void>();

  const fieldsStateCleanup = handleTemplateVariableFieldsState({
    configPort,
    editorAPI,
    editorStore,
    fieldsChangeEmitter,
  });

  handleTemplateVariableInitialization({
    configPort,
    editorAPI,
    onFieldsChange: () => {
      fieldsChangeEmitter.emit();
    },
  });

  const placementStateCleanup = handleTemplateVariablePlacementState({
    configPort,
    editorAPI,
    editorStore,
  });

  const insertionCleanup = handleTemplateVariableInsertion({
    configPort,
    editorAPI,
  });

  const updateCleanup = handleTemplateVariableUpdate({
    configPort,
    editorAPI,
    onFieldsChange: () => {
      fieldsChangeEmitter.emit();
    },
  });

  const selectCleanup = handleTemplateVariableSelect({
    configPort,
    editorAPI,
  });

  const caretMenuCleanup = handleCaretMenuAppearance({
    port: configPort.caretMenu,
    editorAPI,
    editorStore,
    getQuery: getTemplateVariableQuery,
  });

  const caretMenuNavigationCleanup = handleCaretMenuNavigation({
    port: configPort.caretMenu,
    editorAPI,
  });

  const handlesCleanup = watchTemplateVariableHandles({ configPort, editorAPI, editorStore });

  return () => {
    fieldsStateCleanup();
    placementStateCleanup();
    insertionCleanup();
    updateCleanup();
    selectCleanup();
    caretMenuCleanup();
    caretMenuNavigationCleanup();
    handlesCleanup();
  };
};
