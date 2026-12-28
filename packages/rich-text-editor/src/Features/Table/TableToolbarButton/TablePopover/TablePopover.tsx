import type { TablePublicPort } from "@rangex/editor/table";
import { createSignal, For, untrack } from "solid-js";

interface Cell {
  rowIndex: number;
  colIndex: number;
  isActive: boolean;
}

type Grid = Cell[][];

const createGrid = (rows: number, cols: number): Grid => {
  return Array.from({ length: rows }, (_rowVal, rowIndex) => {
    return Array.from({ length: cols }, (_colVal, colIndex) => {
      return { rowIndex, colIndex, isActive: false };
    });
  });
};

interface TablePopoverProps {
  ref: (element: HTMLDivElement) => void;
  id: string;
  table: TablePublicPort;
  maxRows: number;
  maxCols: number;
  onBeforeToggle: (event: ToggleEvent) => void;
  onToggle: (event: ToggleEvent) => void;
}

export const TablePopover = (props: TablePopoverProps) => {
  const size = 12;

  const [grid, setGrid] = createSignal<Grid>(
    untrack(() => createGrid(props.maxRows, props.maxCols)),
  );
  const [selectedCellPos, setSelectedCellPos] = createSignal({
    row: 0,
    col: 0,
  });

  let popover: HTMLDivElement | undefined;
  let gridElement: HTMLDivElement | undefined;

  const dataRowIndex = "data-row-index";
  const dataColIndex = "data-col-index";

  const onPopoverToggle = (event: ToggleEvent) => {
    const { newState } = event;

    props.onToggle(event);

    if (newState === "closed") {
      const clonedGrid = structuredClone(grid());

      for (const row of clonedGrid) {
        for (const cell of row) {
          cell.isActive = false;
        }
      }

      setGrid(clonedGrid);
      setSelectedCellPos({ row: 0, col: 0 });
    }
  };

  const getCellPos = (event: Event) => {
    const { currentTarget } = event;

    if (!(currentTarget instanceof HTMLButtonElement)) {
      throw new Error("CurrentTarget's type is invalid.");
    }

    const rowIndexAttr = currentTarget.getAttribute(dataRowIndex);
    const colIndexAttr = currentTarget.getAttribute(dataColIndex);

    if (rowIndexAttr === null || colIndexAttr === null) {
      throw new Error("Indexes can't be null.");
    }

    return { row: +rowIndexAttr + 1, col: +colIndexAttr + 1 };
  };

  const updateCellsState = (event: Event) => {
    const cellPos = getCellPos(event);

    setSelectedCellPos(cellPos);

    setGrid((prev) => {
      const clonedGrid = structuredClone(prev);

      for (let rowIndex = 0; rowIndex < clonedGrid.length; rowIndex++) {
        const row = clonedGrid[rowIndex];

        for (let colIndex = 0; colIndex < row.length; colIndex++) {
          row[colIndex].isActive = rowIndex < cellPos.row && colIndex < cellPos.col;
        }
      }

      return clonedGrid;
    });
  };

  const insertTable = (event: MouseEvent) => {
    const cellPos = getCellPos(event);

    props.table.insert({ row: cellPos.row, column: cellPos.col });
  };

  const arrowKeyOffsets: Record<string, { row: number; col: number }> = {
    ArrowUp: { row: -1, col: 0 },
    ArrowDown: { row: 1, col: 0 },
    ArrowLeft: { row: 0, col: -1 },
    ArrowRight: { row: 0, col: 1 },
  };

  const onCellKeyDown = (event: KeyboardEvent) => {
    const { key } = event;

    if (key === "Tab") {
      event.preventDefault();
      return;
    }

    if (key === "Backspace") {
      event.preventDefault();
      // Closing returns the focus to the button, so an open sub-toolbar would handle this press too
      event.stopPropagation();

      popover?.hidePopover();
      return;
    }

    const offset = arrowKeyOffsets[key];

    if (!offset) {
      return;
    }

    event.preventDefault();

    const cellPos = getCellPos(event);
    const nextRowIndex = Math.min(Math.max(cellPos.row - 1 + offset.row, 0), props.maxRows - 1);
    const nextColIndex = Math.min(Math.max(cellPos.col - 1 + offset.col, 0), props.maxCols - 1);

    const nextCell = gridElement?.querySelector<HTMLButtonElement>(
      `[${dataRowIndex}="${nextRowIndex}"][${dataColIndex}="${nextColIndex}"]`,
    );

    nextCell?.focus({ focusVisible: true });
  };

  return (
    <div
      ref={(el) => {
        popover = el;
        props.ref(el);
      }}
      id={props.id}
      popover="auto"
      role="dialog"
      aria-label="Insert table"
      class="absolute mt-1 rounded-sm bg-white p-1 shadow-md [position-area:center_bottom] dark:bg-neutral-900"
      onBeforeToggle={props.onBeforeToggle}
      onToggle={onPopoverToggle}
    >
      <div
        ref={gridElement}
        class="mb-1 grid leading-0"
        style={{
          "grid-template-rows": `repeat(${props.maxRows}, ${size}px)`,
          "grid-template-columns": `repeat(${props.maxCols}, ${size}px)`,
        }}
      >
        <For each={grid()} keyed={false}>
          {(row) => (
            <For each={row()} keyed={false}>
              {(cell) => {
                return (
                  <button
                    type="button"
                    popovertarget={props.id}
                    popovertargetaction="hide"
                    autofocus={cell().rowIndex === 0 && cell().colIndex === 0}
                    class="cursor-pointer p-px"
                    aria-label={`Insert ${cell().rowIndex + 1} x ${cell().colIndex + 1} table`}
                    {...{
                      [dataRowIndex]: cell().rowIndex,
                      [dataColIndex]: cell().colIndex,
                    }}
                    onPointerEnter={updateCellsState}
                    onFocus={updateCellsState}
                    onClick={insertTable}
                    onKeyDown={onCellKeyDown}
                  >
                    <span
                      class={[
                        "pointer-events-none inline-block h-full w-full rounded-xs border transition-colors",
                        {
                          "border-neutral-300 dark:border-neutral-600": !cell().isActive,
                          "border-primary-500 bg-primary-500/20": cell().isActive,
                        },
                      ]}
                    />
                  </button>
                );
              }}
            </For>
          )}
        </For>
      </div>
      <div
        aria-hidden="true"
        class="flex justify-center gap-2 font-mono text-xs font-semibold text-neutral-700 dark:text-neutral-300"
      >
        <span>Col: {selectedCellPos().col}</span>
        <span>Row: {selectedCellPos().row}</span>
      </div>
    </div>
  );
};
