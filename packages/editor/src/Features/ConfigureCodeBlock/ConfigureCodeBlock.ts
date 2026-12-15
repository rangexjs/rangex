import { validateCodeBlockLanguage, validateCodeBlockTheme } from "#components/CodeBlock";
import { componentsName } from "#constants";
import { createBlockComponentPlacement } from "#engine-links";

import { handleComponentUnwrap, handleSelectionComponent } from "../_Utilities";
import { CodeHighlighter } from "./CodeHighlighter";
import type { ConfigureCodeBlockParams } from "./ConfigureCodeBlock-types";
import { handleCodeBlockPlacement } from "./HandleCodeBlockPlacement";
import { handleCodeBlockPlacementState } from "./HandleCodeBlockPlacementState";
import { handleLineNumbers } from "./HandleLineNumbers";
import { watchCodeBlockHandles } from "./WatchCodeBlockHandles";

/*
 * Wires up the code block component: the language's and theme's validators, toolbar button state,
 * insert/wrap placement, line numbers, syntax highlighting, and each code block's handle with its quick
 * actions. Returns a cleanup function.
 */
export const configureCodeBlock = ({
  componentsStore,
  configPort,
  editorAPI,
}: ConfigureCodeBlockParams) => {
  configPort.registerValidateLanguage((language) => validateCodeBlockLanguage({ language }));

  configPort.registerValidateTheme((theme) => validateCodeBlockTheme({ theme }));

  const blockComponentPlacement = createBlockComponentPlacement({
    editorAPI,
    componentsStore,
  });
  const codeHighlighter = new CodeHighlighter({
    editorAPI,
    getHighlightInfo: configPort.getHighlightInfo,
    attrValidators: configPort.attrValidators,
  });

  const selectionComponentCleanup = handleSelectionComponent({
    port: configPort,
    editorAPI,
    componentName: componentsName.codeBlock,
  });

  const placementStateCleanup = handleCodeBlockPlacementState({
    configPort,
    editorAPI,
    blockComponentPlacement,
  });

  const unwrapCleanup = handleComponentUnwrap({
    port: configPort,
    editorAPI,
    getComponent: () => configPort.currentComponent,
  });

  const placementCleanup = handleCodeBlockPlacement({
    configPort,
    editorAPI,
    blockComponentPlacement,
  });

  const lineNumbersCleanup = handleLineNumbers({ editorAPI });

  const codeBlockHandlesCleanup = watchCodeBlockHandles({
    configPort,
    editorAPI,
    codeHighlighter,
  });

  return () => {
    selectionComponentCleanup();
    placementStateCleanup();
    unwrapCleanup();
    placementCleanup();
    lineNumbersCleanup();
    codeBlockHandlesCleanup();
    codeHighlighter.cleanup();
  };
};
