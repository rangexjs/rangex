import { createSignal, onCleanup } from "solid-js";

/*
 * Tells whether the page matches the media query. Must run inside an owner, which removes the listener.
 */
export const createMediaQuery = (query: string) => {
  const mediaQueryList = window.matchMedia(query);

  const [matches, setMatches] = createSignal(mediaQueryList.matches);

  const onChange = (event: MediaQueryListEvent) => {
    setMatches(event.matches);
  };

  mediaQueryList.addEventListener("change", onChange);

  onCleanup(() => {
    mediaQueryList.removeEventListener("change", onChange);
  });

  return matches;
};
