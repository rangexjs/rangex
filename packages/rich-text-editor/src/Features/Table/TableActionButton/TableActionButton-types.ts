export interface TableActionButtonProps {
  mainPopoverId: string;
  label: string;
  disabled: () => boolean;
  checked: () => boolean | undefined;
  info: () => string | undefined;
  onClick: () => void;
}
