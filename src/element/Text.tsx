import { Text as KnovaText } from "react-konva";
import type{ TextElement } from "./element";

export const Text = ({element, isSelected}:{element : TextElement, isSelected: boolean}) => (
  <KnovaText
    x= {element.x}
    y= {element.y}
    text= {element.text}
    fontSize= {element.fontSize}
  />
);