import { omit } from "solid-js";

import type { SVGProps } from "./_Utilities";

export const TableCellMerge = (props: SVGProps) => {
  const svgProps = omit(props, "title");

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={`${!props.title}`}
      {...svgProps}
    >
      {props.title && <title>{props.title}</title>}
      <path
        d="M21.6 16.8H13.2V21.6H20.4C21.0627 21.6 21.6 21.0627 21.6 20.4V16.8ZM2.4 14.4H21.6V9.6H2.4V14.4ZM2.4 20.4C2.4 21.0627 2.93726 21.6 3.6 21.6H10.8V16.8H2.4V20.4ZM21.6 3.6C21.6 2.93726 21.0627 2.4 20.4 2.4H13.2V7.2H21.6V3.6ZM2.4 7.2H10.8V2.4H3.6C2.93726 2.4 2.4 2.93726 2.4 3.6V7.2ZM24 20.4C24 22.3882 22.3882 24 20.4 24H3.6C1.61178 24 0 22.3882 0 20.4V3.6C0 1.61177 1.61177 0 3.6 0H20.4C22.3882 0 24 1.61178 24 3.6V20.4Z"
        fill="currentColor"
      />
    </svg>
  );
};
