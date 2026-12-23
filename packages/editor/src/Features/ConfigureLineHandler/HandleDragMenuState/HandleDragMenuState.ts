import {
  blockComponentLineRole,
  blockComponentRole,
  blockComponentRoleSelector,
  contentLineRole,
} from "@rangex/core";

import type { ComponentAvailability, LineLocalNameAvailability } from "#adapters/LineHandler";
import { type BlockComponentName, componentsName } from "#constants";
import { assertNever } from "#utilities";

import { canSetLineLocalName } from "../_Utilities";
import type {
  ComputeCanUnwrapParams,
  ComputeCanUnwrapResult,
  ComputeComponentAvailabilityParams,
  ComputeComponentAvailabilityResult,
  ComputeLineLocalNameAvailabilityParams,
  ComputeLineLocalNameAvailabilityResult,
  ComputeLineNameParams,
  ComputeLineNameResult,
  GetLineBlockComponentNameParams,
  GetLineBlockComponentNameResult,
  HandleDragMenuStateParams,
  IsAllowedAtLineParams,
  IsAllowedAtLineResult,
} from "./HandleDragMenuState-types";

const { accordionItem, blockQuote, codeBlock, list, table, todoList } = componentsName;

const convertibleComponents: BlockComponentName[] = [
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

const emptyComponentAvailability: ComponentAvailability = {
  [accordionItem]: false,
  [blockQuote]: false,
  [codeBlock]: false,
  [list]: false,
  [todoList]: false,
};

const emptyLineLocalNameAvailability: LineLocalNameAvailability = {
  p: false,
  h1: false,
  h2: false,
  h3: false,
  h4: false,
  h5: false,
  h6: false,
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

  const { $$name } = blockComponent;

  return $$name as BlockComponentName;
};

/*
 * What line is: a ContentLine's tag, or the name of the component a BlockComponentLine holds. Null without a line.
 */
const computeLineName = ({ line }: ComputeLineNameParams): ComputeLineNameResult => {
  if (!line) {
    return null;
  }

  if (line.$$editorRole === contentLineRole) {
    const { $$localName } = line;

    if ($$localName === "span") {
      throw new Error("A top-level ContentLine can't be a span.");
    }

    return $$localName;
  }

  if (line.$$editorRole === blockComponentLineRole) {
    const lineComponentName = getLineBlockComponentName({ blockComponentLine: line });

    return lineComponentName;
  }

  return assertNever(line);
};

/*
 * Which components line can be converted to. A component is only offered when the line's ScopedEditable allows that
 * component; a BlockComponentLine additionally hides its own component, and offers nothing when its component isn't
 * convertible at all.
 */
const computeComponentAvailability = ({
  blockComponentPlacement,
  line,
}: ComputeComponentAvailabilityParams): ComputeComponentAvailabilityResult => {
  if (!line) {
    return emptyComponentAvailability;
  }

  if (line.$$editorRole === contentLineRole) {
    const isVisible = (name: BlockComponentName) =>
      isAllowedAtLine({ blockComponentPlacement, line, name });

    const availability: ComponentAvailability = {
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
      convertibleComponents.some((convertibleName) => convertibleName === lineComponentName) &&
      isAllowedAtLine({ blockComponentPlacement, line, name });

    const availability: ComponentAvailability = {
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
 * Which formats (paragraph and headings) line can be changed to.
 */
const computeLineLocalNameAvailability = ({
  line,
}: ComputeLineLocalNameAvailabilityParams): ComputeLineLocalNameAvailabilityResult => {
  if (!line) {
    return emptyLineLocalNameAvailability;
  }

  const availability: LineLocalNameAvailability = {
    p: canSetLineLocalName({ line, localName: "p" }),
    h1: canSetLineLocalName({ line, localName: "h1" }),
    h2: canSetLineLocalName({ line, localName: "h2" }),
    h3: canSetLineLocalName({ line, localName: "h3" }),
    h4: canSetLineLocalName({ line, localName: "h4" }),
    h5: canSetLineLocalName({ line, localName: "h5" }),
    h6: canSetLineLocalName({ line, localName: "h6" }),
  };

  return availability;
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
 * Binds the drag menu's states to the hovered line: what it is, the components it can be converted to, the
 * formats it can be changed to, and whether it can be removed, duplicated or unwrapped. Recomputed when the hovered line
 * or the document structure changes. Returns a cleanup function.
 */
export const handleDragMenuState = ({
  configPort,
  blockComponentPlacement,
  editorStore,
  getCurrentLine,
  lineChange,
}: HandleDragMenuStateParams) => {
  const sources = [lineChange, editorStore.structureChange];

  const lineNameCleanup = configPort.bindLineName({
    compute: () => {
      const lineName = computeLineName({ line: getCurrentLine() });

      return lineName;
    },
    sources,
  });

  const componentAvailabilityCleanup = configPort.bindComponentAvailability({
    compute: () => {
      const availability = computeComponentAvailability({
        blockComponentPlacement,
        line: getCurrentLine(),
      });

      return availability;
    },
    sources,
  });

  const lineLocalNameAvailabilityCleanup = configPort.bindLineLocalNameAvailability({
    compute: () => {
      const availability = computeLineLocalNameAvailability({ line: getCurrentLine() });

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
    lineLocalNameAvailabilityCleanup();
    componentAvailabilityCleanup();
    lineNameCleanup();
  };
};
