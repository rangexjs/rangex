import type {
  TableInsertDeleteAction,
  TableLimits,
  TableMergeSplitAction,
  TableSectionTypeAction,
} from "@rangex/editor/table";

import type {
  GetHeaderColumnInfoParams,
  GetInsertDeleteInfoParams,
  GetMergeSplitInfoParams,
  GetSectionTypeInfoParams,
  TableHeaderColumnMessages,
  TableInsertDeleteMessages,
  TableMergeSplitMessages,
  TableSectionTypeMessages,
} from "./TableActionInfo-types";

const singleCellMessage = "Select a single cell.";

const getMaxRowsMessage = (limits: TableLimits) => {
  const message = `A table can have at most ${limits.maxRows} rows.`;

  return message;
};

const getMaxColsMessage = (limits: TableLimits) => {
  const message = `A table can have at most ${limits.maxCols} columns.`;

  return message;
};

const sectionTypeMessages: TableSectionTypeMessages = {
  header: { alreadyInSection: "Already in the header." },
  body: { alreadyInSection: "Already in the body." },
  footer: { alreadyInSection: "Already in the footer." },
};

const headerColumnMessages: TableHeaderColumnMessages = {
  noBodyRows: "Header columns need at least one body row.",
  notFirstColumn: "Only the first column can be a header column.",
};

const createMergeSplitMessages = (limits: TableLimits): TableMergeSplitMessages => {
  const messages: TableMergeSplitMessages = {
    mergeSelected: {
      notMultipleCells: "Select at least two cells to merge.",
      differentSections: "Selected cells are in different sections.",
    },
    mergeUp: {
      notSingleCell: singleCellMessage,
      noNeighbor: "There is no cell above.",
      spanMismatch: "The cell and the cell above must span the same columns.",
      differentSections: "The cell above is in a different section.",
    },
    mergeDown: {
      notSingleCell: singleCellMessage,
      noNeighbor: "There is no cell below.",
      spanMismatch: "The cell and the cell below must span the same columns.",
      differentSections: "The cell below is in a different section.",
    },
    mergeLeft: {
      notSingleCell: singleCellMessage,
      noNeighbor: "There is no cell to the left.",
      spanMismatch: "The cell and its left neighbor must span the same rows.",
    },
    mergeRight: {
      notSingleCell: singleCellMessage,
      noNeighbor: "There is no cell to the right.",
      spanMismatch: "The cell and its right neighbor must span the same rows.",
    },
    splitHorizontally: { notSingleCell: singleCellMessage, maxCols: getMaxColsMessage(limits) },
    splitVertically: { notSingleCell: singleCellMessage, maxRows: getMaxRowsMessage(limits) },
    splitFully: { notSpanned: "None of the selected cells are merged." },
  };

  return messages;
};

const createInsertDeleteMessages = (limits: TableLimits): TableInsertDeleteMessages => {
  const insertRowMessages = {
    insertNotAllowed: "A row can't be inserted here.",
    maxRows: getMaxRowsMessage(limits),
  };

  const insertColumnMessages = {
    insertNotAllowed: "A column can't be inserted here.",
    maxCols: getMaxColsMessage(limits),
  };

  const messages: TableInsertDeleteMessages = {
    insertRowAbove: insertRowMessages,
    insertRowBelow: insertRowMessages,
    insertColumnLeft: insertColumnMessages,
    insertColumnRight: insertColumnMessages,
    deleteRow: { deleteNotAllowed: "These rows can't be deleted." },
    deleteColumn: { deleteNotAllowed: "These columns can't be deleted." },
  };

  return messages;
};

/*
 * Returns the message telling why a section type action is disabled, or undefined when it has no reason.
 */
export const getSectionTypeInfo = <Action extends TableSectionTypeAction>({
  action,
  reason,
}: GetSectionTypeInfoParams<Action>): string | undefined => {
  if (!reason) {
    return undefined;
  }

  const actionMessages: TableSectionTypeMessages[Action] = sectionTypeMessages[action];

  const info = actionMessages[reason];

  return info;
};

/*
 * Returns the message telling why the header column action is disabled, or undefined when it has no reason.
 */
export const getHeaderColumnInfo = ({ reason }: GetHeaderColumnInfoParams): string | undefined => {
  if (!reason) {
    return undefined;
  }

  const info = headerColumnMessages[reason];

  return info;
};

/*
 * Returns the message telling why a merge or split action is disabled, or undefined when it has no reason.
 */
export const getMergeSplitInfo = <Action extends TableMergeSplitAction>({
  action,
  reason,
  limits,
}: GetMergeSplitInfoParams<Action>): string | undefined => {
  if (!reason) {
    return undefined;
  }

  const messages = createMergeSplitMessages(limits);

  const actionMessages: TableMergeSplitMessages[Action] = messages[action];

  const info = actionMessages[reason];

  return info;
};

/*
 * Returns the message telling why an insert or delete action is disabled, or undefined when it has no reason.
 */
export const getInsertDeleteInfo = <Action extends TableInsertDeleteAction>({
  action,
  reason,
  limits,
}: GetInsertDeleteInfoParams<Action>): string | undefined => {
  if (!reason) {
    return undefined;
  }

  const messages = createInsertDeleteMessages(limits);

  const actionMessages: TableInsertDeleteMessages[Action] = messages[action];

  const info = actionMessages[reason];

  return info;
};
