import type { CreateTableMenuParams, TableMenuGroup } from "../TableMenu";

const FullWidthInfo = () => {
  return (
    <>
      <p>
        Set your column widths, then turn this on to fill the available space. Columns won't get
        narrower than the widths you set.
      </p>
      <p>Resizing the table can turn this off.</p>
      <p>
        <span class="font-semibold">Tip:</span> Hold Shift and drag the last column's right border
        to resize all columns together.
      </p>
    </>
  );
};

/** The row grip menu's items, in groups. */
export const createRowGripMenu = ({ handle, $handle }: CreateTableMenuParams): TableMenuGroup[] => [
  [
    {
      type: "segmented",
      label: "Row type",
      options: [
        {
          label: "Header",
          disabled: () => $handle.sectionType().header.disabled,
          checked: () => $handle.sectionType().header.checked,
          onClick: () => handle.changeSectionType("header"),
        },
        {
          label: "Body",
          disabled: () => $handle.sectionType().body.disabled,
          checked: () => $handle.sectionType().body.checked,
          onClick: () => handle.changeSectionType("body"),
        },
        {
          label: "Footer",
          disabled: () => $handle.sectionType().footer.disabled,
          checked: () => $handle.sectionType().footer.checked,
          onClick: () => handle.changeSectionType("footer"),
        },
      ],
    },
  ],
  [
    {
      type: "button",
      label: "Insert row above",
      icon: "TableInsertAbove",
      closesMenu: true,
      disabled: () => $handle.insertDelete().insertRowAbove.disabled,
      checked: () => $handle.insertDelete().insertRowAbove.checked,
      onClick: () => handle.changeInsertDelete("insertRowAbove"),
    },
    {
      type: "button",
      label: "Insert row below",
      icon: "TableInsertBelow",
      closesMenu: true,
      disabled: () => $handle.insertDelete().insertRowBelow.disabled,
      checked: () => $handle.insertDelete().insertRowBelow.checked,
      onClick: () => handle.changeInsertDelete("insertRowBelow"),
    },
  ],
  [
    {
      type: "button",
      label: "Delete row",
      icon: "TableDeleteRow",
      closesMenu: true,
      disabled: () => $handle.insertDelete().deleteRow.disabled,
      checked: () => $handle.insertDelete().deleteRow.checked,
      onClick: () => handle.changeInsertDelete("deleteRow"),
    },
  ],
];

/** The column grip menu's items, in groups. */
export const createColGripMenu = ({ handle, $handle }: CreateTableMenuParams): TableMenuGroup[] => [
  [
    {
      type: "button",
      label: "Header column",
      icon: "TableHeaderCol",
      closesMenu: false,
      disabled: () => $handle.headerColumn().disabled,
      checked: () => $handle.headerColumn().checked,
      onClick: () => handle.changeHeaderColumn(!$handle.headerColumn().checked),
    },
    {
      type: "button",
      label: "Full width table",
      icon: "ArrowsOutLineHorizontal",
      info: () => <FullWidthInfo />,
      closesMenu: true,
      disabled: () => false,
      checked: () => $handle.widthMode() === "full",
      onClick: () => handle.widthMode.set($handle.widthMode() === "full" ? "exact" : "full"),
    },
  ],
  [
    {
      type: "button",
      label: "Insert column left",
      icon: "TableInsertLeft",
      closesMenu: true,
      disabled: () => $handle.insertDelete().insertColumnLeft.disabled,
      checked: () => $handle.insertDelete().insertColumnLeft.checked,
      onClick: () => handle.changeInsertDelete("insertColumnLeft"),
    },
    {
      type: "button",
      label: "Insert column right",
      icon: "TableInsertRight",
      closesMenu: true,
      disabled: () => $handle.insertDelete().insertColumnRight.disabled,
      checked: () => $handle.insertDelete().insertColumnRight.checked,
      onClick: () => handle.changeInsertDelete("insertColumnRight"),
    },
  ],
  [
    {
      type: "button",
      label: "Delete column",
      icon: "TableDeleteCol",
      closesMenu: true,
      disabled: () => $handle.insertDelete().deleteColumn.disabled,
      checked: () => $handle.insertDelete().deleteColumn.checked,
      onClick: () => handle.changeInsertDelete("deleteColumn"),
    },
  ],
];
