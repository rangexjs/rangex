import { FloatingPortal } from "@rangex/solid";

import { useEditorContext } from "#context";
import { Icon } from "#ui";

interface EdgeHandleProps {
  mount: HTMLElement;
  portalClass: string;
  handleClass: string;
  title: string;
}

const EdgeHandle = (props: EdgeHandleProps) => (
  <FloatingPortal mount={props.mount} class={props.portalClass}>
    <div
      class={[
        "btn-neutral-solid flex items-center justify-center rounded-sm",
        props.handleClass,
      ]}
      title={props.title}
    >
      <Icon name="Plus" class="size-2" />
    </div>
  </FloatingPortal>
);

export const TableEdgeHandles = () => {
  const editor = useEditorContext();
  const { table } = editor;

  if (!table) {
    throw new Error("Table can't be undefined.");
  }

  return (
    <>
      <EdgeHandle
        mount={table.rowHandleEl}
        portalClass="mt-1 cursor-ns-resize"
        handleClass="h-4"
        title="Click to add a row, drag to add or remove rows"
      />

      <EdgeHandle
        mount={table.colHandleEl}
        portalClass="ml-1 cursor-ew-resize"
        handleClass="w-4 h-full"
        title="Click to add a column, drag to add or remove columns"
      />
    </>
  );
};
