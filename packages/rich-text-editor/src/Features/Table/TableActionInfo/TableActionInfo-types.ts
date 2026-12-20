import type {
  TableHeaderColumnState,
  TableInsertDeleteAction,
  TableInsertDeleteState,
  TableLimits,
  TableMergeSplitAction,
  TableMergeSplitState,
  TableSectionTypeAction,
  TableSectionTypeState,
} from "@rangex/editor/table";

export type TableSectionTypeReasons = {
  [Action in TableSectionTypeAction]: NonNullable<TableSectionTypeState[Action]["reason"]>;
};

export type TableMergeSplitReasons = {
  [Action in TableMergeSplitAction]: NonNullable<TableMergeSplitState[Action]["reason"]>;
};

export type TableInsertDeleteReasons = {
  [Action in TableInsertDeleteAction]: NonNullable<TableInsertDeleteState[Action]["reason"]>;
};

export type TableHeaderColumnReasons = NonNullable<TableHeaderColumnState["reason"]>;

export type TableSectionTypeMessages = {
  [Action in TableSectionTypeAction]: Record<TableSectionTypeReasons[Action], string>;
};

export type TableMergeSplitMessages = {
  [Action in TableMergeSplitAction]: Record<TableMergeSplitReasons[Action], string>;
};

export type TableInsertDeleteMessages = {
  [Action in TableInsertDeleteAction]: Record<TableInsertDeleteReasons[Action], string>;
};

export type TableHeaderColumnMessages = Record<TableHeaderColumnReasons, string>;

export interface GetSectionTypeInfoParams<Action extends TableSectionTypeAction> {
  action: Action;
  reason: TableSectionTypeReasons[Action] | undefined;
}

export interface GetHeaderColumnInfoParams {
  reason: TableHeaderColumnReasons | undefined;
}

export interface GetMergeSplitInfoParams<Action extends TableMergeSplitAction> {
  action: Action;
  reason: TableMergeSplitReasons[Action] | undefined;
  limits: TableLimits;
}

export interface GetInsertDeleteInfoParams<Action extends TableInsertDeleteAction> {
  action: Action;
  reason: TableInsertDeleteReasons[Action] | undefined;
  limits: TableLimits;
}
