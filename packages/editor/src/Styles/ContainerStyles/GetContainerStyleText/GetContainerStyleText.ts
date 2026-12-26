import AnchorPositioning from "../AnchorPositioning.css?inline";
import BlockResizer from "../BlockResizer.css?inline";
import CaretMenu from "../CaretMenu.css?inline";
import EditorContainer from "../EditorContainer.css?inline";
import MobileBar from "../MobileBar.css?inline";

export const getContainerStyleText = () => {
  const styleTexts: string[] = [];

  styleTexts.push(AnchorPositioning, BlockResizer, CaretMenu, EditorContainer, MobileBar);

  const containerStyleText = styleTexts.join("");

  return containerStyleText;
};
