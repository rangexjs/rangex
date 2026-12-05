import type {
  CreateDragImageWrapperParams,
  CreateDragImageWrapperResult,
} from "./CreateDragImageWrapper-types";

/*
 * Wraps a drag image's content in an inert, off-screen element.
 */
export const createDragImageWrapper = ({
  content,
}: CreateDragImageWrapperParams): CreateDragImageWrapperResult => {
  const wrapper = document.createElement("div");

  wrapper.inert = true;
  wrapper.style.setProperty("position", "fixed");
  wrapper.style.setProperty("top", "-10000px");
  wrapper.style.setProperty("left", "-10000px");
  wrapper.style.setProperty("pointer-events", "none");

  wrapper.append(content);

  return wrapper;
};
