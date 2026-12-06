import { getCommonStyles } from "../GetCommonStyles";

/*
 * Builds the style text for rendered snapshot output: the common styles alone.
 */
export const getViewStyles = () => {
  const viewStyles = getCommonStyles();

  return viewStyles;
};
