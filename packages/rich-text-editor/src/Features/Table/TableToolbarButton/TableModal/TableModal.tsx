import type { TablePublicPort } from "@rangex/editor/table";
import { createSignal, createUniqueId, Repeat } from "solid-js";

import { Slider } from "#ui";

import { FixedPosModal } from "../../../_Utilities";

interface SizeControlProps {
  label: string;
  max: number;
  value: number;
  autofocus?: boolean;
  onChange: (value: number) => void;
}

const SizeControl = (props: SizeControlProps) => {
  return (
    <div>
      <div
        aria-hidden="true"
        class="mb-2 flex justify-between text-sm font-medium text-neutral-700 dark:text-neutral-200"
      >
        <span>{props.label}</span>
        <span>{props.value}</span>
      </div>
      <Slider
        label={props.label}
        min={1}
        max={props.max}
        value={props.value}
        class="cursor-pointer"
        autofocus={props.autofocus}
        onChange={props.onChange}
      />
    </div>
  );
};

interface TableModalProps {
  ref: (element: HTMLDialogElement) => void;
  table: TablePublicPort;
  maxRows: number;
  maxCols: number;
  onKeyboardClose?: () => void;
}

export const TableModal = (props: TableModalProps) => {
  const defaultSize = 3;

  const modalId = createUniqueId();

  let modal: HTMLDialogElement | undefined;

  const [rows, setRows] = createSignal(() => Math.min(defaultSize, props.maxRows));
  const [cols, setCols] = createSignal(() => Math.min(defaultSize, props.maxCols));

  const onToggle = (event: ToggleEvent) => {
    if (event.newState !== "open") {
      return;
    }

    setRows(Math.min(defaultSize, props.maxRows));
    setCols(Math.min(defaultSize, props.maxCols));
  };

  const insertTable = () => {
    if (!modal) {
      throw new Error("Modal can't be undefined.");
    }

    // The editor's content can't get the focus while the modal is open
    modal.close();

    props.table.insert({ row: rows(), column: cols() });
  };

  return (
    <FixedPosModal
      ref={(el) => {
        modal = el;
        props.ref(el);
      }}
      id={modalId}
      title="Insert table"
      onToggle={onToggle}
      onKeyboardClose={props.onKeyboardClose}
    >
      <div
        aria-hidden="true"
        class="mx-auto mt-3 mb-4 grid size-40 gap-0.5"
        style={{
          "grid-template-rows": `repeat(${rows()}, minmax(0, 1fr))`,
          "grid-template-columns": `repeat(${cols()}, minmax(0, 1fr))`,
        }}
      >
        <Repeat count={rows() * cols()}>
          <span class="rounded-xs border border-neutral-300 bg-neutral-100 dark:border-neutral-600 dark:bg-neutral-800" />
        </Repeat>
      </div>

      <div class="mb-6 flex flex-col gap-4">
        <SizeControl
          autofocus={true}
          label="Rows"
          max={props.maxRows}
          value={rows()}
          onChange={setRows}
        />
        <SizeControl label="Columns" max={props.maxCols} value={cols()} onChange={setCols} />
      </div>

      <div class="text-right">
        <button
          type="button"
          class="btn-primary-solid rounded-sm px-4 py-1 text-sm font-semibold"
          onClick={insertTable}
        >
          Insert
        </button>
      </div>
    </FixedPosModal>
  );
};
