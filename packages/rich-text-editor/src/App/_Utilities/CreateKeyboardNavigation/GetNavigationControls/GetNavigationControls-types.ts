export interface GetNavigationControlsParams {
  toolbar: HTMLElement;
}

export interface NavigationControls {
  focusedControl: HTMLElement;
  previousControl: HTMLElement | undefined;
  nextControl: HTMLElement | undefined;
  previousGroupControl: HTMLElement | undefined;
  nextGroupControl: HTMLElement | undefined;
  firstControl: HTMLElement;
  lastControl: HTMLElement;
}
