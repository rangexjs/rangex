import type {
  CreateTableEdgeHandlesPortParams,
  CreateTableEdgeHandlesPortResult,
  TableEdgeHandlesConfigPort,
  TableEdgeHandlesPortInternals,
} from "./CreateTableEdgeHandlesPort-types";

/*
 * Holds one table's edge handle elements, one per axis, for its handle: creates them in the registry with the handle's
 * public side and the axis as context, and removes them.
 */
export const createTableEdgeHandlesPort = ({
  edgeHandleRegistry,
  defaultOptions,
  getContext,
}: CreateTableEdgeHandlesPortParams): CreateTableEdgeHandlesPortResult => {
  const internals: TableEdgeHandlesPortInternals = {
    edgeHandleElements: null,
  };

  const configPort: TableEdgeHandlesConfigPort = {
    getEdgeHandleOptions() {
      const options = edgeHandleRegistry.options;
      const edgeHandleOptions = {
        getRowAnchorStyle: options?.getRowAnchorStyle ?? defaultOptions.getRowAnchorStyle,
        getColAnchorStyle: options?.getColAnchorStyle ?? defaultOptions.getColAnchorStyle,
        hideDelayMs: options?.hideDelayMs ?? defaultOptions.hideDelayMs,
      };

      return edgeHandleOptions;
    },

    createEdgeHandleElements() {
      if (internals.edgeHandleElements) {
        throw new Error("EdgeHandle elements were already created.");
      }

      const edgeHandleElements = {
        row: edgeHandleRegistry.create(getContext("row")),
        col: edgeHandleRegistry.create(getContext("col")),
      };

      internals.edgeHandleElements = edgeHandleElements;

      return edgeHandleElements;
    },

    removeEdgeHandleElements() {
      if (!internals.edgeHandleElements) {
        throw new Error("EdgeHandle elements weren't created.");
      }

      edgeHandleRegistry.remove(internals.edgeHandleElements.row);
      edgeHandleRegistry.remove(internals.edgeHandleElements.col);

      internals.edgeHandleElements = null;
    },
  };

  return { configPort };
};
