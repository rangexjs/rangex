import { ReadOnly, Table } from "@rangex/solid";
import { createMemo, createSignal, createUniqueId } from "solid-js";

import { useEditorContext } from "#context";
import { Icon } from "#ui";
import { getClickPointerType, openPopoverOnArrowDown, returnFocusToInvoker } from "#utilities";

import { ToolbarButton } from "../../_Utilities";
import { TableModal } from "./TableModal";
import { TablePopover } from "./TablePopover";

export const TableToolbarButton = () => {
  const editor = useEditorContext();
  const { table, readOnly } = editor;

  if (!table) {
    throw new Error("Table can't be undefined.");
  }

  const $table = Table(table);
  const $readOnly = ReadOnly(readOnly);

  const maxRows = Math.min(10, table.limits.maxRows);
  const maxCols = Math.min(10, table.limits.maxCols);

  const [checked, setChecked] = createSignal(false);

  const popoverId = createUniqueId();

  let button: HTMLButtonElement | undefined;
  let popover: HTMLDivElement | undefined;
  let modal: HTMLDialogElement | undefined;

  const onToolbarButtonClick = (event: MouseEvent) => {
    const pointerType = getClickPointerType(event);

    if (pointerType !== "touch" && pointerType !== "pen") {
      return;
    }

    if (!modal) {
      throw new Error("Modal can't be undefined.");
    }

    // Keeps the popover closed
    event.preventDefault();

    modal.showModal();
  };

  const onModalKeyboardClose = () => {
    if (!button) {
      throw new Error("Button can't be undefined.");
    }

    button.focus();
  };

  const onPopoverToggle = (event: ToggleEvent) => {
    setChecked(event.newState === "open");
  };

  const disabled = createMemo(() => !$table.canInsert() || !!$readOnly?.enabled());

  return (
    <span>
      <ToolbarButton
        ref={(el) => (button = el)}
        checked={checked()}
        disabled={disabled()}
        hasChevron={true}
        commandfor={popoverId}
        command="toggle-popover"
        onClick={onToolbarButtonClick}
        onKeyDown={(event) => openPopoverOnArrowDown({ event, popover })}
      >
        <Icon name="Table" title="Table" class="size-4" />
      </ToolbarButton>
      <TablePopover
        ref={(el) => (popover = el)}
        id={popoverId}
        table={table}
        maxRows={maxRows}
        maxCols={maxCols}
        onBeforeToggle={(event) => returnFocusToInvoker({ event, invoker: button })}
        onToggle={onPopoverToggle}
      />
      <TableModal
        ref={(el) => (modal = el)}
        table={table}
        maxRows={maxRows}
        maxCols={maxCols}
        onKeyboardClose={onModalKeyboardClose}
      />
    </span>
  );
};
