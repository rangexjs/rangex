import {
  blockComponentLineRole,
  blockComponentRole,
  blockComponentRoleSelector,
  contentLineRole,
} from "@rangex/core";

import type { TurnIntoAvailability } from "#adapters/LineHandler";
import { type BlockComponentName, componentsName } from "#constants";
import { assertNever } from "#utilities";

import type {
  ComputeCanUnwrapParams,
  ComputeCanUnwrapResult,
  ComputeTurnIntoAvailabilityParams,
  ComputeTurnIntoAvailabilityResult,
  GetLineBlockComponentNameParams,
  GetLineBlockComponentNameResult,
  HandleDragMenuStateParams,
  IsAllowedAtLineParams,
  IsAllowedAtLineResult,
} from "./HandleDragMenuState-types";

const { accordionItem, blockQuote, codeBlock, list, table, todoList } = componentsName;

const turnableComponents: BlockComponentName[] = [
  accordionItem,
  blockQuote,
  codeBlock,
  list,
  todoList,
];

const unwrappableComponents: BlockComponentName[] = [
  accordionItem,
  blockQuote,
  codeBlock,
  list,
  table,
  todoList,
];

const emptyTurnIntoAvailability: TurnIntoAvailability = {
  [accordionItem]: false,
  [blockQuote]: false,
  [codeBlock]: false,
  [list]: false,
  [todoList]: false,
};

/*
 * Whether the ScopedEditable holding line accepts the named component, per its
 * $$allowedComponents.
 */
const isAllowedAtLine = ({
  blockComponentPlacement,
  line,
  name,
}: IsAllowedAtLineParams): IsAllowedAtLineResult => {
  const allowed = blockComponentPlacement.canWrap({
    fromNode: line,
    fromOffset: 0,
    toNode: line,
    toOffset: 0,
    scope: "current",
    allowedComponents: [name],
  });

  return allowed;
};

/*
 * The name of the BlockComponent a BlockComponentLine holds.
 */
const getLineBlockComponentName = ({
  blockComponentLine,
}: GetLineBlockComponentNameParams): GetLineBlockComponentNameResult => {
  const blockComponent = blockComponentLine.$$querySelector(blockComponentRoleSelector);

  if (blockComponent?.$$editorRole !== blockComponentRole) {
    throw new Error("BlockComponent's type is invalid.");
  }

  return blockComponent.$$name;
};

/*
 * Which "Turn Into" targets are valid for line. A target is only offered when the line's ScopedEditable allows that
 * component; a BlockComponentLine additionally hides its own component, and offers nothing when its component isn't
 * turnable at all.
 */
const computeTurnIntoAvailability = ({
  blockComponentPlacement,
  line,
}: ComputeTurnIntoAvailabilityParams): ComputeTurnIntoAvailabilityResult => {
  if (!line) {
    return emptyTurnIntoAvailability;
  }

  if (line.$$editorRole === contentLineRole) {
    const isVisible = (name: BlockComponentName) =>
      isAllowedAtLine({ blockComponentPlacement, line, name });

    const availability: TurnIntoAvailability = {
      [accordionItem]: isVisible(accordionItem),
      [blockQuote]: isVisible(blockQuote),
      [codeBlock]: isVisible(codeBlock),
      [list]: isVisible(list),
      [todoList]: isVisible(todoList),
    };

    return availability;
  }

  if (line.$$editorRole === blockComponentLineRole) {
    const lineComponentName = getLineBlockComponentName({ blockComponentLine: line });

    const isVisible = (name: BlockComponentName) =>
      lineComponentName !== name &&
      turnableComponents.some((turnableName) => turnableName === lineComponentName) &&
      isAllowedAtLine({ blockComponentPlacement, line, name });

    const availability: TurnIntoAvailability = {
      [accordionItem]: isVisible(accordionItem),
      [blockQuote]: isVisible(blockQuote),
      [codeBlock]: isVisible(codeBlock),
      [list]: isVisible(list),
      [todoList]: isVisible(todoList),
    };

    return availability;
  }

  return assertNever(line);
};

/*
 * Whether line is a BlockComponentLine whose component can be unwrapped into text.
 */
const computeCanUnwrap = ({ line }: ComputeCanUnwrapParams): ComputeCanUnwrapResult => {
  if (line?.$$editorRole !== blockComponentLineRole) {
    return false;
  }

  const lineComponentName = getLineBlockComponentName({ blockComponentLine: line });

  const canUnwrap = unwrappableComponents.some((name) => name === lineComponentName);

  return canUnwrap;
};

/*
 * Binds the drag menu's states to the hovered line: its "Turn Into" targets, and whether it can be removed, duplicated
 * or unwrapped. Recomputed when the hovered line or the document structure changes. Returns a cleanup function.
 */
export const handleDragMenuState = ({
  configPort,
  blockComponentPlacement,
  editorStore,
  getCurrentLine,
  lineChange,
}: HandleDragMenuStateParams) => {
  const sources = [lineChange, editorStore.structureChange];

  const turnIntoAvailabilityCleanup = configPort.bindTurnIntoAvailability({
    compute: () => {
      const availability = computeTurnIntoAvailability({
        blockComponentPlacement,
        line: getCurrentLine(),
      });

      return availability;
    },
    sources,
  });

  const canRemoveCleanup = configPort.bindCanRemove({
    compute: () => getCurrentLine() !== null,
    sources,
  });

  const canDuplicateCleanup = configPort.bindCanDuplicate({
    compute: () => getCurrentLine() !== null,
    sources,
  });

  const canUnwrapCleanup = configPort.bindCanUnwrap({
    compute: () => {
      const canUnwrap = computeCanUnwrap({ line: getCurrentLine() });

      return canUnwrap;
    },
    sources,
  });

  return () => {
    canUnwrapCleanup();
    canDuplicateCleanup();
    canRemoveCleanup();
    turnIntoAvailabilityCleanup();
  };
};
