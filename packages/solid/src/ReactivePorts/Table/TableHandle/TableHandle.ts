import type { TablePublicHandle } from "@rangex/editor/table";

import { createStateAccessor } from "../../../_Utilities";
import type { ReactiveTableHandle } from "./TableHandle-types";

export const TableHandle = (publicHandle: TablePublicHandle): ReactiveTableHandle => {
  const handle: ReactiveTableHandle = {
    widthMode: createStateAccessor(publicHandle.widthMode),
    limitReached: createStateAccessor(publicHandle.limitReached),
    quickActionsOpen: createStateAccessor(publicHandle.quickActionsOpen),
    contextMenuOpen: createStateAccessor(publicHandle.contextMenuOpen),
    gripsOpen: createStateAccessor(publicHandle.gripsOpen),
    lockedGrip: createStateAccessor(publicHandle.lockedGrip),
    touchCellSelectionActive: createStateAccessor(publicHandle.touchCellSelectionActive),
    sectionType: createStateAccessor(publicHandle.sectionType),
    mergeSplit: createStateAccessor(publicHandle.mergeSplit),
    insertDelete: createStateAccessor(publicHandle.insertDelete),
    cellType: createStateAccessor(publicHandle.cellType),
    headerColumn: createStateAccessor(publicHandle.headerColumn),
    verticalAlignment: createStateAccessor(publicHandle.verticalAlignment),
    cellResizing: createStateAccessor(publicHandle.cellResizing),
    clearContents: createStateAccessor(publicHandle.clearContents),
    touchCellSelection: createStateAccessor(publicHandle.touchCellSelection),
  };

  return handle;
};
