import { contentLineRole, contentLineRoleSelector, type InlineComponent } from "@rangex/core";

import { isTemplateVariableStorage } from "#components/TemplateVariable";
import { componentsName } from "#constants";
import { watchComponents } from "#engine-links";
import { createEmitter } from "#utilities";

import { handleComponentUnwrap, handleQuickActionsAppearance } from "../../_Utilities";
import type {
  HandleTemplateVariableStatesParams,
  WatchTemplateVariableHandlesParams,
  WatchTemplateVariableHandlesResult,
} from "./WatchTemplateVariableHandles-types";

const quickActionsAnchorStyle = {
  top: "calc(anchor(bottom) + 4px)",
  left: "anchor(left)",
};

const getTemplateVariableContentLine = (templateVariable: InlineComponent) => {
  const contentLine = templateVariable.$$querySelector(contentLineRoleSelector);

  if (contentLine?.$$editorRole !== contentLineRole) {
    throw new Error("Template variable is missing its ContentLine.");
  }

  return contentLine;
};

/*
 * Binds a template variable handle's fieldName to the template variable's storage, recomputed on every snapshot, and
 * its displayText to the template variable's own content, recomputed whenever its content changes. Returns a cleanup
 * function.
 */
const handleTemplateVariableStates = ({
  configHandle,
  component,
  editorAPI,
  editorStore,
}: HandleTemplateVariableStatesParams) => {
  const fieldNameCleanup = configHandle.bindFieldName({
    compute: () => {
      const storage = component.$$customStorage;

      if (!isTemplateVariableStorage(storage)) {
        return "";
      }

      return storage.fieldName;
    },
    sources: [editorStore.snapshotIndex],
  });

  const contentChangeEmitter = createEmitter<() => void>();

  const observer = new MutationObserver(() => {
    contentChangeEmitter.emit();
  });

  observer.observe(component, { subtree: true, childList: true, characterData: true });

  const displayTextCleanup = configHandle.bindDisplayText({
    compute: () => {
      if (!component.$$rootEditable) {
        return "";
      }

      const contentLine = getTemplateVariableContentLine(component);

      const displayText = editorAPI.getPlainText({
        fromNode: contentLine,
        fromOffset: 0,
        toNode: contentLine,
        toOffset: contentLine.$$childNodes.length,
      });

      return displayText;
    },
    sources: [contentChangeEmitter],
  });

  return () => {
    displayTextCleanup();
    observer.disconnect();
    fieldNameCleanup();
  };
};

/*
 * Gives every template variable in the RootEditable a handle while it's there: binds its fieldName and displayText to
 * the template variable, wires its unwrap and creates its quick actions element, shown below the template variable
 * while it or the element is hovered. All of them are removed when the template variable leaves. Returns a cleanup
 * function.
 */
export const watchTemplateVariableHandles = ({
  configPort,
  editorAPI,
  editorStore,
}: WatchTemplateVariableHandlesParams): WatchTemplateVariableHandlesResult => {
  const templateVariableCleanups = new Map<InlineComponent, () => void>();

  const attachTemplateVariable = (component: InlineComponent) => {
    const configHandle = configPort.createHandle(component);

    const statesCleanup = handleTemplateVariableStates({
      configHandle,
      component,
      editorAPI,
      editorStore,
    });

    const unwrapCleanup = handleComponentUnwrap({
      port: configHandle,
      editorAPI,
      getComponent: () => component,
    });

    const quickActionsCleanup = handleQuickActionsAppearance({
      configPort: configHandle,
      component,
      editorAPI,
      anchorStyle: quickActionsAnchorStyle,
    });

    templateVariableCleanups.set(component, () => {
      quickActionsCleanup();
      unwrapCleanup();
      statesCleanup();
    });
  };

  const detachTemplateVariable = (component: InlineComponent) => {
    const templateVariableCleanup = templateVariableCleanups.get(component);

    if (!templateVariableCleanup) {
      throw new Error("TemplateVariable isn't tracked.");
    }

    templateVariableCleanup();
    templateVariableCleanups.delete(component);
  };

  const watchCleanup = watchComponents({
    editorAPI,
    componentName: componentsName.templateVariable,
    onAttach: (component) => {
      attachTemplateVariable(component);
    },
    onDetach: (component) => {
      detachTemplateVariable(component);
    },
  });

  return () => {
    watchCleanup();
  };
};
