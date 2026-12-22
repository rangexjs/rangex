import { validateCodeBlockParams, validateCodeBlockPartialParams } from "#components/CodeBlock";
import { componentsName } from "#constants";
import { createBlockComponentPlacement, createComponentLookup } from "#engine-links";

import { handleComponentUnwrap } from "../_Utilities";
import { CodeHighlighter } from "./CodeHighlighter";
import type { ConfigureCodeBlockParams } from "./ConfigureCodeBlock-types";
import { handleCodeBlockPlacement } from "./HandleCodeBlockPlacement";
import { handleCodeBlockPlacementState } from "./HandleCodeBlockPlacementState";
import { handleCodeBlockSelectionState } from "./HandleCodeBlockSelectionState";
import { handleLineNumbers } from "./HandleLineNumbers";
import { watchCodeBlockHandles } from "./WatchCodeBlockHandles";

/*
 * Wires up the code block component: the params' validation, toolbar button state,
 * insert/wrap placement, line numbers, syntax highlighting, and each code block's handle with its quick
 * actions. Returns a cleanup function.
 */
export const configureCodeBlock = ({
  componentsStore,
  editorStore,
  configPort,
  editorAPI,
}: ConfigureCodeBlockParams) => {
  configPort.registerValidate(({ language, theme }) =>
    validateCodeBlockParams({ language, theme }),
  );

  configPort.registerValidatePartial(({ language, theme }) =>
    validateCodeBlockPartialParams({ language, theme }),
  );

  const blockComponentPlacement = createBlockComponentPlacement({
    editorAPI,
    componentsStore,
  });
  const componentLookup = createComponentLookup({ editorAPI });
  const { attrValidators } = componentsStore.get(componentsName.codeBlock);
  const codeHighlighter = new CodeHighlighter({
    editorAPI,
    getHighlightInfo: configPort.getHighlightInfo,
    attrValidators,
  });

  const selectionStateCleanup = handleCodeBlockSelectionState({
    configPort,
    editorStore,
    componentLookup,
  });

  const placementStateCleanup = handleCodeBlockPlacementState({
    configPort,
    editorStore,
    blockComponentPlacement,
  });

  const unwrapCleanup = handleComponentUnwrap({
    port: configPort,
    editorAPI,
    getComponent: () => {
      const codeBlock = componentLookup.closestBySelection({
        components: [componentsName.codeBlock],
      });

      return codeBlock;
    },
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
    editorStore,
    codeHighlighter,
  });

  return () => {
    selectionStateCleanup();
    placementStateCleanup();
    unwrapCleanup();
    placementCleanup();
    lineNumbersCleanup();
    codeBlockHandlesCleanup();
    codeHighlighter.cleanup();
  };
};
